import { NextRequest, NextResponse } from "next/server";
import { ACCESSORIES } from "@/data/accessories";
import { INSTRUMENTS } from "@/data/instruments";
import { SOUND_SYSTEMS } from "@/data/soundSystems";
import { getStripeClient } from "@/lib/stripe";
import { CartProduct } from "@/types/instrument";

interface CheckoutItemInput {
  id: string;
  quantity: number;
}

const SERVER_CATALOG: CartProduct[] = [
  ...INSTRUMENTS,
  ...SOUND_SYSTEMS,
  ...ACCESSORIES,
];

export async function POST(request: NextRequest) {
  try {
    const stripe = getStripeClient();
    if (!stripe) {
      return NextResponse.json(
        {
          error:
            "Falta configurar STRIPE_SECRET_KEY en las variables de entorno del servidor (.env.local).",
        },
        { status: 500 }
      );
    }

    const body = (await request.json()) as { items?: unknown };
    if (!body || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "El carrito está vacío o tiene un formato inválido." },
        { status: 400 }
      );
    }

    const requestedItems = body.items as CheckoutItemInput[];
    const lineItems: {
      price_data: {
        currency: string;
        product_data: { name: string; description: string };
        unit_amount: number;
      };
      quantity: number;
    }[] = [];

    for (const item of requestedItems) {
      if (
        !item ||
        typeof item.id !== "string" ||
        typeof item.quantity !== "number" ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        return NextResponse.json(
          { error: "Cantidad o identificador de producto inválido." },
          { status: 400 }
        );
      }

      // Validar existencia, stock y precio real únicamente desde el servidor
      const catalogItem = SERVER_CATALOG.find((entry) => entry.id === item.id);
      if (!catalogItem) {
        return NextResponse.json(
          { error: `El producto "${item.id}" no existe en el catálogo.` },
          { status: 400 }
        );
      }

      if (item.quantity > catalogItem.stock) {
        return NextResponse.json(
          {
            error: `Stock insuficiente para ${catalogItem.name}. Disponibles: ${catalogItem.stock}.`,
          },
          { status: 400 }
        );
      }

      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: `${catalogItem.brand} ${catalogItem.name}`,
            description: catalogItem.shortDescription,
          },
          unit_amount: Math.round(catalogItem.price * 100),
        },
        quantity: item.quantity,
      });
    }

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
      request.nextUrl.origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe no devolvió una URL de pago válida." },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: session.url }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Error inesperado al iniciar el pago con Stripe.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
