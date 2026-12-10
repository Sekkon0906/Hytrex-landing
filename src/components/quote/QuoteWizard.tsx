"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

import { budgets, features, projectTypes, timelines, type QuoteOption } from "@/data/quote";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/contact";
import { EASE } from "@/lib/motion";

const STEPS = ["Proyecto", "Funciones", "Plazo", "Presupuesto", "Contacto"] as const;

const fmt = (m: number) => `$${m.toLocaleString("es-CO", { maximumFractionDigits: 1 })} M`;

function Choice({ option, selected, onClick }: { option: QuoteOption; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex flex-col items-start border p-5 text-left transition-colors duration-300",
        selected ? "border-hx-red bg-hx-red/10" : "border-white/10 hover:border-white/35",
      )}
    >
      <span className="text-sm font-semibold text-white">{option.label}</span>
      {option.hint && <span className="mt-1 text-[0.72rem] text-hx-400">{option.hint}</span>}
    </button>
  );
}

export function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [type, setType] = useState<string>();
  const [feats, setFeats] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>("normal");
  const [budget, setBudget] = useState<string>();
  const [contact, setContact] = useState({ name: "", email: "", company: "", details: "" });

  const estimate = useMemo(() => {
    const t = projectTypes.find((o) => o.id === type);
    if (!t?.base) return null;
    const add = features.filter((f) => feats.includes(f.id)).reduce((s, f) => s + (f.add ?? 0), 0);
    const factor = timelines.find((o) => o.id === timeline)?.factor ?? 1;
    return [(t.base[0] + add * 0.6) * factor, (t.base[1] + add) * factor] as const;
  }, [type, feats, timeline]);

  const canNext = [Boolean(type), true, Boolean(timeline), Boolean(budget), contact.name.trim() && contact.email.includes("@")][step];

  const label = (list: QuoteOption[], id?: string) => list.find((o) => o.id === id)?.label ?? "—";

  const send = () => {
    const msg = [
      "Hola Hytrex, quiero cotizar un proyecto.",
      `Tipo: ${label(projectTypes, type)}`,
      `Funciones: ${feats.map((f) => label(features, f)).join(", ") || "—"}`,
      `Plazo: ${label(timelines, timeline)}`,
      `Presupuesto: ${label(budgets, budget)}`,
      estimate ? `Estimado de la web: ${fmt(estimate[0])} – ${fmt(estimate[1])}` : "",
      `Nombre: ${contact.name}`,
      `Correo: ${contact.email}`,
      contact.company && `Empresa: ${contact.company}`,
      contact.details && `Detalles: ${contact.details}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener");
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
      <div>
        {/* Progreso */}
        <ol className="flex gap-2">
          {STEPS.map((s, i) => (
            <li key={s} className="flex-1">
              <span className={cn("block h-0.5 transition-colors duration-500", i <= step ? "bg-hx-red" : "bg-white/10")} />
              <span className={cn("mt-2 hidden text-[0.58rem] tracking-[0.18em] uppercase sm:block", i === step ? "text-white" : "text-hx-400")}>
                {s}
              </span>
            </li>
          ))}
        </ol>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: EASE.out }}
            className="mt-10 min-h-[22rem]"
          >
            {step === 0 && (
              <>
                <h2 className="text-xl font-bold">¿Qué quieres construir?</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {projectTypes.map((o) => (
                    <Choice key={o.id} option={o} selected={type === o.id} onClick={() => setType(o.id)} />
                  ))}
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <h2 className="text-xl font-bold">¿Qué necesita incluir?</h2>
                <p className="mt-2 text-sm text-hx-400">Marca todas las que apliquen. Puedes saltar este paso.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {features.map((o) => (
                    <Choice
                      key={o.id}
                      option={o}
                      selected={feats.includes(o.id)}
                      onClick={() => setFeats((f) => (f.includes(o.id) ? f.filter((x) => x !== o.id) : [...f, o.id]))}
                    />
                  ))}
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <h2 className="text-xl font-bold">¿Para cuándo lo necesitas?</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {timelines.map((o) => (
                    <Choice key={o.id} option={o} selected={timeline === o.id} onClick={() => setTimeline(o.id)} />
                  ))}
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <h2 className="text-xl font-bold">¿Con qué presupuesto cuentas?</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {budgets.map((o) => (
                    <Choice key={o.id} option={o} selected={budget === o.id} onClick={() => setBudget(o.id)} />
                  ))}
                </div>
              </>
            )}
            {step === 4 && (
              <>
                <h2 className="text-xl font-bold">¿A quién le enviamos la propuesta?</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {(
                    [
                      ["name", "Nombre *", "text"],
                      ["email", "Correo *", "email"],
                      ["company", "Empresa (opcional)", "text"],
                    ] as const
                  ).map(([k, l, t]) => (
                    <label key={k} className="flex flex-col gap-2 text-[0.65rem] tracking-[0.16em] text-hx-300 uppercase">
                      {l}
                      <input
                        type={t}
                        value={contact[k]}
                        onChange={(e) => setContact((c) => ({ ...c, [k]: e.target.value }))}
                        className="border border-white/12 bg-transparent px-4 py-3 text-sm tracking-normal text-white normal-case outline-none focus:border-hx-red"
                      />
                    </label>
                  ))}
                  <label className="flex flex-col gap-2 text-[0.65rem] tracking-[0.16em] text-hx-300 uppercase sm:col-span-2">
                    Cuéntanos más (opcional)
                    <textarea
                      rows={4}
                      value={contact.details}
                      onChange={(e) => setContact((c) => ({ ...c, details: e.target.value }))}
                      className="border border-white/12 bg-transparent px-4 py-3 text-sm tracking-normal text-white normal-case outline-none focus:border-hx-red"
                    />
                  </label>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
            className="text-[0.7rem] font-bold tracking-[0.18em] text-hx-300 uppercase transition-colors hover:text-white disabled:opacity-0"
          >
            ← Atrás
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => (step === STEPS.length - 1 ? send() : setStep((s) => s + 1))}
            className="bg-hx-red px-7 py-3.5 text-[0.7rem] font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-hx-red-bright disabled:opacity-35"
          >
            {step === STEPS.length - 1 ? "Enviar por WhatsApp" : "Siguiente →"}
          </button>
        </div>
      </div>

      {/* Resumen con estimación en vivo */}
      <aside className="hx-card h-fit p-7 lg:sticky lg:top-28">
        <span className="text-[0.6rem] font-semibold tracking-[0.2em] text-hx-red uppercase">Estimación orientativa</span>
        <p className="mt-4 text-2xl font-extrabold text-white">
          {estimate ? `${fmt(estimate[0])} – ${fmt(estimate[1])}` : "—"}
        </p>
        <p className="mt-1 text-[0.7rem] text-hx-400">COP · antes de impuestos</p>
        <dl className="mt-6 space-y-3 text-[0.78rem]">
          <div><dt className="text-hx-400">Proyecto</dt><dd className="text-white">{label(projectTypes, type)}</dd></div>
          <div><dt className="text-hx-400">Funciones</dt><dd className="text-white">{feats.length || "—"}</dd></div>
          <div><dt className="text-hx-400">Plazo</dt><dd className="text-white">{label(timelines, timeline)}</dd></div>
        </dl>
        <p className="mt-6 border-t border-white/8 pt-4 text-[0.68rem] leading-relaxed text-hx-400">
          Es un rango de referencia, no una oferta. La propuesta final llega después de una llamada corta para entender tu caso.
        </p>
      </aside>
    </div>
  );
}
