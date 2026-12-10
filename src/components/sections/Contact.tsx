"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whatsappLink } from "@/lib/contact";

const faqs = [
  { q: "¿Cuánto cuesta un proyecto?", a: "Depende del alcance. Usa el cotizador para ver un rango en un minuto; la propuesta final llega tras una llamada corta." },
  { q: "¿Cuánto tarda?", a: "Una landing, una a dos semanas. Una plataforma o app, entre uno y cuatro meses, con entregas cada dos semanas." },
  { q: "¿El código es mío?", a: "Sí. Al terminar recibes el código, los accesos y la documentación." },
  { q: "¿Dan soporte después de lanzar?", a: "Sí, ofrecemos planes de mantenimiento y evolución del producto." },
  { q: "¿Trabajan con clientes fuera de Colombia?", a: "Sí, trabajamos de forma remota con cualquier país." },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const ready = form.name.trim() && form.email.includes("@") && form.message.trim();

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    window.open(
      whatsappLink(`Hola Hytrex, soy ${form.name} (${form.email}).\n\n${form.message}`),
      "_blank",
      "noopener",
    );
  };

  const field =
    "border border-white/12 bg-transparent px-4 py-3 text-sm tracking-normal text-white normal-case outline-none focus:border-hx-red";
  const lbl = "flex flex-col gap-2 text-[0.65rem] tracking-[0.16em] text-hx-300 uppercase";

  return (
    <section id="contacto" className="relative border-t border-white/6 py-24">
      <div className="hx-container grid gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title={
              <>
                ¿Tienes un proyecto <span className="text-hx-red">en mente?</span>
              </>
            }
            subtitle="Escríbenos y te respondemos el mismo día hábil. Si prefieres un número, usa el cotizador."
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/cotizar" arrow>
              Cotiza tu proyecto
            </Button>
            <Button href={whatsappLink("Hola Hytrex, quiero hablar de un proyecto.")} variant="outline" arrow>
              WhatsApp
            </Button>
          </div>

          <form onSubmit={send} className="mt-12 grid gap-4 sm:grid-cols-2">
            <label className={lbl}>
              Nombre
              <input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className={lbl}>
              Correo
              <input type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label className={`${lbl} sm:col-span-2`}>
              ¿Qué necesitas?
              <textarea rows={4} className={field} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <button
              type="submit"
              disabled={!ready}
              className="w-fit bg-hx-red px-7 py-3.5 text-[0.7rem] font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-hx-red-bright disabled:opacity-35"
            >
              Enviar mensaje
            </button>
          </form>
        </div>

        <div>
          <span className="text-[0.65rem] font-semibold tracking-[0.22em] text-hx-red uppercase">Preguntas frecuentes</span>
          <ul className="mt-6 divide-y divide-white/8 border-y border-white/8">
            {faqs.map((f) => (
              <li key={f.q}>
                <details className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white">
                    {f.q}
                    <span className="text-hx-red transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[0.82rem] leading-relaxed text-hx-400">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
