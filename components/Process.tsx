"use client";

import { useRef } from "react";
import { m, useInView } from "framer-motion";

type Step = {
  number: string;
  title: string;
  benefit: string;
  description: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Consulta inicial",
    benefit: "Sin honorarios, sin formularios.",
    description:
      "Una charla de 30 a 45 minutos —presencial o por videollamada— donde me contás qué tenés en mente, qué presupuesto manejás y en qué plazos necesitás moverte.",
  },
  {
    number: "02",
    title: "Anteproyecto",
    benefit: "El proyecto toma forma antes de la obra.",
    description:
      "Plantas, cortes y volumetría que plasman la idea. Definimos programa, orientación y partido arquitectónico. Incluye dos rondas de ajuste.",
  },
  {
    number: "03",
    title: "Proyecto ejecutivo",
    benefit: "Todo lo necesario para construir con cualquier empresa.",
    description:
      "Documentación técnica completa: plantas acotadas, detalles constructivos, memoria descriptiva y presupuesto de referencia.",
  },
  {
    number: "04",
    title: "Dirección de obra",
    benefit: "Alguien de tu lado en cada visita.",
    description:
      "Control de calidad, coordinación con el constructor y comunicación directa. Cualquier desvío se detecta a tiempo.",
  },
];

export default function Process() {
  const lineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(lineRef, { once: true, amount: 0.4 });

  return (
    <section
      id="proceso"
      style={{ background: "var(--bg-2)" }}
    >
      {/* Header */}
      <div
        className="max-w-7xl mx-auto px-6 lg:px-16 py-20 lg:py-28 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
        style={{ borderBottom: "1px solid var(--border-sub)" }}
      >
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="gold-line" />
            <span className="eyebrow">Proceso</span>
          </div>
          <h2
            className="font-cormorant font-light text-[var(--text)]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            Cómo trabajamos.
          </h2>
        </m.div>

        <m.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="font-dm font-light text-[var(--text-muted)] max-w-xs leading-relaxed lg:text-right"
          style={{ fontSize: "0.875rem" }}
        >
          Cada etapa tiene un objetivo claro y un entregable concreto. No hay sorpresas a mitad del camino.
        </m.p>
      </div>

      {/* Timeline */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 lg:py-24">

        {/* Animated gold line (desktop only) */}
        <div ref={lineRef} className="hidden lg:block mb-0 relative h-px">
          <div
            className="absolute inset-0 origin-left"
            style={{
              background: "linear-gradient(to right, var(--gold), var(--gold-dim), transparent 80%)",
              transform: isInView ? "scaleX(1)" : "scaleX(0)",
              transition: "transform 1.2s cubic-bezier(0.16,1,0.3,1)",
            }}
          />
        </div>

        {/* Steps — horizontal on desktop, vertical on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-0 divide-y lg:divide-y-0 lg:divide-x"
          style={{ borderColor: "var(--border-sub)" }}
        >
          {steps.map((step, i) => (
            <m.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
              className="flex flex-col gap-5 pt-10 pb-8 lg:px-8 first:lg:pl-0 last:lg:pr-0"
              style={{ borderColor: "var(--border-sub)" }}
            >
              {/* Dot on timeline line (desktop) */}
              <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-3">
                {/* Dot */}
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0 hidden lg:block"
                  style={{ background: "var(--gold)", marginTop: "-1.1rem", marginBottom: "0.5rem" }}
                />

                {/* Number */}
                <span
                  className="font-cormorant font-light text-[var(--gold)]"
                  style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1 }}
                >
                  {step.number}
                </span>
              </div>

              {/* Title */}
              <h3
                className="font-cormorant font-light text-[var(--text)]"
                style={{ fontSize: "clamp(1.25rem, 2vw, 1.625rem)", letterSpacing: "-0.01em" }}
              >
                {step.title}
              </h3>

              {/* Benefit — italic pull */}
              <p
                className="font-dm font-light text-[var(--text)]"
                style={{
                  fontSize: "0.8125rem",
                  borderLeft: "2px solid var(--gold-dim)",
                  paddingLeft: "0.75rem",
                  lineHeight: 1.5,
                }}
              >
                {step.benefit}
              </p>

              {/* Description */}
              <p
                className="font-dm font-light text-[var(--text-muted)] leading-relaxed"
                style={{ fontSize: "0.8125rem" }}
              >
                {step.description}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
