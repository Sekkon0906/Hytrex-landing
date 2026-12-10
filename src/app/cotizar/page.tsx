import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteWizard } from "@/components/quote/QuoteWizard";

export const metadata: Metadata = {
  title: "Cotiza tu proyecto — Hytrex",
  description: "Responde cinco preguntas y recibe un rango estimado para tu proyecto de software.",
};

export default function CotizarPage() {
  return (
    <>
      <Navbar />
      <main className="hx-container flex-1 pt-36 pb-24">
        <span className="text-[0.65rem] font-semibold tracking-[0.22em] text-hx-red uppercase">Cotizador</span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight uppercase sm:text-5xl">Cotiza tu proyecto</h1>
        <p className="mt-4 max-w-xl text-sm text-hx-300">
          Cinco preguntas, un minuto. Al final ves un rango estimado y nos envías el resumen.
        </p>
        <div className="mt-14">
          <QuoteWizard />
        </div>
      </main>
      <Footer />
    </>
  );
}
