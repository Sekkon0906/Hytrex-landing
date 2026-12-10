import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { title: "Descubrimiento", time: "1 semana", text: "Entendemos el problema, el negocio y a quién va dirigido." },
  { title: "Arquitectura", time: "1 semana", text: "Elegimos tecnología, modelo de datos y alcance de la primera versión." },
  { title: "Diseño", time: "1–2 semanas", text: "Prototipos navegables que apruebas antes de escribir código." },
  { title: "Desarrollo", time: "Por sprints", text: "Entregas cada dos semanas para que veas el avance real." },
  { title: "Entrega y soporte", time: "Continuo", text: "Publicación, capacitación y acompañamiento después del lanzamiento." },
];

export function Process() {
  return (
    <section id="proceso" className="relative border-t border-white/6 bg-hx-900 py-24">
      <div className="hx-container">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          align="center"
          title="De la idea al producto, sin sorpresas."
        />
        <RevealGroup step={0.08} className="mt-16 grid gap-px overflow-hidden border border-white/8 bg-white/8 md:grid-cols-5">
          {steps.map((s, i) => (
            <RevealItem key={s.title} className="h-full">
              <div className="group h-full bg-hx-900 p-7 transition-colors duration-500 hover:bg-hx-800">
                <span className="text-3xl font-extrabold text-white/10 transition-colors duration-500 group-hover:text-hx-red">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-sm font-bold tracking-wide text-white uppercase">{s.title}</h3>
                <span className="mt-1 block text-[0.6rem] tracking-[0.18em] text-hx-red uppercase">{s.time}</span>
                <p className="mt-3 text-[0.8rem] leading-relaxed text-hx-400">{s.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
