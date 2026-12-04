import { NextRequest, NextResponse } from "next/server";
import { getStripeClient } from "@/lib/stripe";

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id");
  if (!sessionId || sessionId.length > 256 || !sessionId.startsWith("cs_")) {
    return NextResponse.json(
      { error: "El identificador de sesión no es válido." },
      { status: 400 }
    );
  }

  const { stripe, error } = getStripeClient();
  if (!stripe) {
    return NextResponse.json({ error }, { status: 500 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return NextResponse.json({ status: session.payment_status });
  } catch {
    return NextResponse.json(
      { error: "Stripe no pudo verificar esta sesión de pago." },
      { status: 502 }
    );
  }
}
