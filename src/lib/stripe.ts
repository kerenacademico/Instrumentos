import "server-only";
import Stripe from "stripe";

let stripeClient: Stripe | null = null;

export function getStripeClient(): { stripe?: Stripe; error?: string } {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey) {
    return { error: "Falta configurar STRIPE_SECRET_KEY en .env.local." };
  }

  if (!secretKey.startsWith("sk_test_") && !secretKey.startsWith("sk_live_")) {
    return {
      error: "STRIPE_SECRET_KEY debe comenzar por sk_test_ o sk_live_.",
    };
  }

  if (!stripeClient) {
    stripeClient = new Stripe(secretKey);
  }

  return { stripe: stripeClient };
}
