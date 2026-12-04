import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { ACCESSORIES } from "@/data/accessories";
import { INSTRUMENTS } from "@/data/instruments";
import { SOUND_SYSTEMS } from "@/data/soundSystems";
import { getStripeClient } from "@/lib/stripe";
import { CartProduct } from "@/types/instrument";

const SERVER_CATALOG: CartProduct[] = [
  ...INSTRUMENTS,
  ...SOUND_SYSTEMS,
  ...ACCESSORIES,
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud no es JSON válido." },
      { status: 400 }
    );
  }

  if (!isRecord(body) || !Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json(
      { error: "El carrito está vacío o tiene un formato inválido." },
      { status: 400 }
    );
  }

  const quantities = new Map<string, number>();
  for (const item of body.items) {
    if (
      !isRecord(item) ||
      typeof item.id !== "string" ||
      typeof item.quantity !== "number" ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      return NextResponse.json(
        { error: "Cantidad o identificador de producto inválido." },
        { status: 400 }
      );
    }

    const quantity = (quantities.get(item.id) ?? 0) + item.quantity;
    if (!Number.isSafeInteger(quantity)) {
      return NextResponse.json(
        { error: "La cantidad solicitada no es válida." },
        { status: 400 }
      );
    }
    quantities.set(item.id, quantity);
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const [id, quantity] of quantities) {
    const catalogItem = SERVER_CATALOG.find((entry) => entry.id === id);
    if (!catalogItem) {
      return NextResponse.json(
        { error: `El producto "${id}" no existe en el catálogo.` },
        { status: 400 }
      );
    }

    if (quantity > catalogItem.stock) {
      return NextResponse.json(
        {
          error: `Stock insuficiente para ${catalogItem.name}. Disponibles: ${catalogItem.stock}.`,
        },
        { status: 400 }
      );
    }

    if (!Number.isSafeInteger(catalogItem.price) || catalogItem.price <= 0) {
      return NextResponse.json(
        { error: `El precio de ${catalogItem.name} no es válido.` },
        { status: 500 }
      );
    }

    lineItems.push({
      price_data: {
        currency: "cop",
        product_data: {
          name: catalogItem.name,
        },
        unit_amount: catalogItem.price * 100,
      },
      quantity,
    });
  }

  const { stripe, error } = getStripeClient();
  if (!stripe) {
    return NextResponse.json({ error }, { status: 500 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!siteUrl) {
    return NextResponse.json(
      { error: "Falta configurar NEXT_PUBLIC_SITE_URL en .env.local." },
      { status: 500 }
    );
  }

  let successUrl: string;
  let cancelUrl: string;
  try {
    const site = new URL(siteUrl);
    if (site.protocol !== "https:" && site.protocol !== "http:") {
      throw new Error("Protocolo no válido");
    }
    successUrl = `${new URL("/success", site).toString()}?session_id={CHECKOUT_SESSION_ID}`;
    cancelUrl = new URL("/cancel", site).toString();
  } catch {
    return NextResponse.json(
      { error: "NEXT_PUBLIC_SITE_URL no es una URL válida." },
      { status: 500 }
    );
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: successUrl,
      cancel_url: cancelUrl,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe no devolvió una URL de pago." },
        { status: 502 }
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "No se pudo crear la sesión de pago con Stripe.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
