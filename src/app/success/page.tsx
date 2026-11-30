import { Suspense } from "react";
import { SuccessContent } from "@/components/SuccessContent";

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-white/10 p-8 text-center text-sm text-slate-300 shadow-2xl shadow-black/40 backdrop-blur-xl">
            Verificando confirmación de compra...
          </div>
        }
      >
        <SuccessContent />
      </Suspense>
    </div>
  );
}
