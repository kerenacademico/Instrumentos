---
name: stripe-integration
description: Integra flujos de pago seguros con Stripe en Next.js (App Router) usando Route Handlers y variables de entorno del servidor.
---

# Reglas de Integración con Stripe

1. Nunca guardes `STRIPE_SECRET_KEY` en variables `NEXT_PUBLIC_*` ni calcules precios finales en el cliente.
2. Crea un *Route Handler* en `src/app/api/checkout/route.ts` que reciba los ítems del carrito, valide precios e inventario en el servidor y cree una sesión de Stripe Checkout (`stripe.checkout.sessions.create`).
3. Devuelve la `url` de la sesión al cliente para redirigir al usuario y crea las rutas `/success` y `/cancel` para confirmar el estado de la compra.
4. Maneja estados de carga y errores de red de forma clara en el botón de pago.