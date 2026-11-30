import Link from "next/link";

export default function CancelPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-white/10 p-8 text-center shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-400/15 text-amber-300">
          <svg
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </div>

        <span className="mt-5 inline-block rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300">
          Pago cancelado
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          No se realizó ningún cargo
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Cancelaste el proceso de pago en Stripe Checkout. Tus instrumentos
          siguen guardados en el carrito por si deseas intentarlo más tarde.
        </p>

        <div className="mt-7 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-300 hover:to-amber-400"
          >
            Volver a la tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
