"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";

type Service = {
  number: string;
  title: string;
  description: string;
  items: string[];
};

const services: Service[] = [
  {
    number: "01",
    title: "Proyectos Residenciales",
    description:
      "Casas y departamentos desde la idea hasta la documentación técnica completa. Trabajo con vos desde el programa de necesidades hasta el último detalle constructivo.",
    items: [
      "Vivienda unifamiliar",
      "Apartamentos y PH",
      "Cabañas y segunda vivienda",
      "Documentación ejecutiva",
    ],
  },
  {
    number: "02",
    title: "Refacciones y Ampliaciones",
    description:
      "Intervenciones en edificios existentes con criterio. El desafío no es construir desde cero sino resolver bien lo que ya está y agregarle valor real.",
    items: [
      "Readecuación de planta",
      "Ampliaciones por encima o al fondo",
      "Reciclaje de locales",
      "Permisos y regularización",
    ],
  },
  {
    number: "03",
    title: "Dirección de Obra",
    description:
      "Seguimiento semanal en obra, control de materiales y coordinación con el constructor. Para que lo que se dibujó sea lo que se construye.",
    items: [
      "Visitas periódicas a obra",
      "Control de avance y calidad",
      "Gestión de proveedores",
      "Certificados de avance",
    ],
  },
  {
    number: "04",
    title: "Renders y Visualización 3D",
    description:
      "Imágenes realistas del proyecto antes de construir. Útil para tomar decisiones de materiales, presentar ante un consorcio o visualizar cómo va a quedar.",
    items: [
      "Renders exteriores e interiores",
      "Recorridos virtuales",
      "Plantas y cortes ilustrados",
      "Infografías para DDJJ",
    ],
  },
];

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
      style={{ borderBottom: "1px solid var(--border-sub)" }}
    >
      <button
        className="w-full text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <div className="grid grid-cols-12 items-center gap-4 py-7 lg:py-9 px-6 lg:px-16">
          {/* Number */}
          <div className="col-span-1 hidden lg:block">
            <span
              className="font-cormorant font-light transition-colors duration-300"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                color: open ? "var(--gold)" : "var(--text-muted)",
              }}
            >
              {service.number}
            </span>
          </div>

          {/* Title */}
          <div className="col-span-10 lg:col-span-7">
            <h3
              className="font-cormorant font-light leading-tight transition-colors duration-300"
              style={{
                fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
                letterSpacing: "-0.01em",
                color: open ? "var(--gold)" : "var(--text)",
              }}
            >
              {service.title}
            </h3>
          </div>

          {/* Items preview (desktop, closed) */}
          <div className="col-span-3 hidden lg:flex gap-0 flex-wrap justify-end">
            {!open && (
              <span
                className="font-dm font-light text-[var(--text-muted)] text-right"
                style={{ fontSize: "0.6875rem", letterSpacing: "0.1em" }}
              >
                {service.items.slice(0, 2).join(" · ")}
              </span>
            )}
          </div>

          {/* Toggle icon */}
          <div className="col-span-2 lg:col-span-1 flex justify-end">
            <span
              className="w-5 h-5 flex items-center justify-center transition-transform duration-300 flex-shrink-0"
              style={{
                transform: open ? "rotate(45deg)" : "rotate(0deg)",
                color: open ? "var(--gold)" : "var(--text-muted)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M7 1v12M1 7h12" strokeLinecap="round" />
              </svg>
            </span>
          </div>
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 px-6 lg:px-16">
              {/* Spacer */}
              <div className="hidden lg:block lg:col-span-1" />

              {/* Description */}
              <div className="lg:col-span-5">
                <p
                  className="font-dm font-light text-[var(--text-muted)] leading-relaxed"
                  style={{ fontSize: "0.9375rem" }}
                >
                  {service.description}
                </p>
              </div>

              {/* Items */}
              <div className="lg:col-span-5 lg:col-start-8">
                <ul className="flex flex-col gap-3">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="font-dm font-light text-[var(--text-muted)] flex items-center gap-3"
                      style={{ fontSize: "0.8125rem" }}
                    >
                      <span
                        className="inline-block flex-shrink-0"
                        style={{ width: "1.5rem", height: 1, background: "var(--gold-dim)" }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  );
}

export default function Services() {
  return (
    <section id="servicios" style={{ background: "var(--bg-2)" }}>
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
            <span className="eyebrow">Servicios</span>
          </div>
          <h2
            className="font-cormorant font-light text-[var(--text)]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            En qué puedo ayudarte.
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
          Trabajo de forma independiente, sin intermediarios.
          Comunicación directa en cada etapa del proyecto.
        </m.p>
      </div>

      {/* Service rows */}
      <div className="max-w-7xl mx-auto">
        {services.map((service, i) => (
          <ServiceRow key={service.number} service={service} index={i} />
        ))}
      </div>
    </section>
  );
}
