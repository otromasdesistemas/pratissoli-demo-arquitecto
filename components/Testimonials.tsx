"use client";

import { m } from "framer-motion";

type Testimonial = {
  quote: string;
  name: string;
  project: string;
  year: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Valentín entendió desde el principio que no queríamos una casa moderna de revista. Queríamos una casa nuestra. El resultado es exactamente eso.",
    name: "Lucía y Marcos P.",
    project: "Casa Urquiza",
    year: "2023",
  },
  {
    quote:
      "Lo que más me sorprendió fue la honestidad. En ningún momento me prometió cosas que no podía cumplir. El presupuesto cerró en número y los plazos se respetaron.",
    name: "Fernando A.",
    project: "PH Chacarita",
    year: "2023",
  },
  {
    quote:
      "La obra duró seis meses. Valentín pasó todas las semanas. Nunca tuve que llamarlo para saber qué estaba pasando — siempre llegaba él primero.",
    name: "Carolina y Diego S.",
    project: "Residencia Devoto",
    year: "2022",
  },
];

export default function Testimonials() {
  return (
    <section
      style={{
        background: "var(--bg-2)",
        borderTop: "1px solid var(--border-sub)",
        borderBottom: "1px solid var(--border-sub)",
      }}
    >
      {/* Header row */}
      <div
        className="max-w-7xl mx-auto px-6 lg:px-16 py-14 flex items-center gap-5"
        style={{ borderBottom: "1px solid var(--border-sub)" }}
      >
        <span className="gold-line" />
        <span className="eyebrow">Clientes</span>
      </div>

      {/* Testimonials grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x"
          style={{ borderColor: "var(--border-sub)" }}
        >
          {testimonials.map((t, i) => (
            <m.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: i * 0.12 }}
              className="flex flex-col gap-8 py-14 lg:px-10 first:lg:pl-0 last:lg:pr-0"
            >
              {/* Open quote mark */}
              <span
                className="font-cormorant font-light text-[var(--gold)] select-none leading-none"
                style={{ fontSize: "4rem", lineHeight: 0.7, opacity: 0.35 }}
                aria-hidden
              >
                &ldquo;
              </span>

              {/* Quote */}
              <blockquote
                className="font-cormorant font-light text-[var(--text)] leading-snug flex-1"
                style={{ fontSize: "clamp(1.1rem, 2vw, 1.375rem)", letterSpacing: "-0.01em" }}
              >
                {t.quote}
              </blockquote>

              {/* Attribution */}
              <div className="flex flex-col gap-1">
                <span
                  className="font-dm font-light text-[var(--text)]"
                  style={{ fontSize: "0.8125rem" }}
                >
                  {t.name}
                </span>
                <span
                  className="font-dm font-light text-[var(--text-muted)] uppercase"
                  style={{ fontSize: "0.5625rem", letterSpacing: "0.15em" }}
                >
                  {t.project} · {t.year}
                </span>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
