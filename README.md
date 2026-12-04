This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Pagos con Wompi

El checkout usa Wompi Colombia. Configura estas variables en `.env.local`:

- `NEXT_PUBLIC_SITE_URL`: URL base de la tienda.
- `NEXT_PUBLIC_WOMPI_PUBLIC_KEY`: llave pública de prueba (`pub_test_`) o producción (`pub_prod_`).
- `WOMPI_PRIVATE_KEY`: llave privada del mismo entorno (`prv_test_` o `prv_prod_`).
- `WOMPI_INTEGRITY_SECRET`: secreto de integridad correspondiente al mismo entorno.

Las llaves privada y de integridad solo se usan en el servidor. Los precios del catálogo se interpretan y muestran en COP; Wompi recibe el total en centavos. La ruta de confirmación verifica el estado de la transacción desde el servidor antes de mostrar el pago como aprobado.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
