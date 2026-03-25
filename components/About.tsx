"use client";

import Image from "next/image";
import { m } from "framer-motion";

const formation = [
  { year: "2008", item: "Arquitecto, FADU-UBA" },
  { year: "2011", item: "Posgrado en Construcción Sustentable, UBA" },
  { year: "2013", item: "Bianchi & Coll. Arquitectos" },
  { year: "2016", item: "Estudio propio, Buenos Aires" },
];

const values = [
  {
    title: "Construir bien, no construir mucho",
    body: "Prefiero hacer pocos proyectos al año y hacerlos bien. Cuatro a seis proyectos activos, cada uno con atención real.",
  },
  {
    title: "Sustentabilidad sin marketing",
    body: "Orientación solar, ventilación cruzada y materiales de bajo impacto desde el anteproyecto, no como agregado en el brochure.",
  },
  {
    title: "El cliente sabe lo que quiere vivir",
    body: "Mi trabajo es traducir eso al lenguaje de la arquitectura. El resultado tiene que ser tuyo, no mío.",
  },
];

export default function About() {
  return (
    <section
      id="sobre-mi"
      style={{ background: "var(--bg)" }}
    >
      {/* Full-width opening quote */}
      <m.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6 lg:px-16 py-20 lg:py-28"
        style={{ borderBottom: "1px solid var(--border-sub)" }}
      >
        <div className="flex items-center gap-3 mb-8">
          <span className="gold-line" />
          <span className="eyebrow">Sobre mí</span>
        </div>

        <blockquote
          className="font-cormorant font-light text-[var(--text)] leading-tight max-w-4xl"
          style={{
            fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          &ldquo;Me interesa lo que ya está ahí: la huella del tiempo, la lógica original de la planta,
          los materiales que quedan cuando sacás el revestimiento.&rdquo;
        </blockquote>
      </m.div>

      {/* Main 2-col editorial grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12">

        {/* Left column — portrait + formation */}
        <m.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex flex-col gap-10"
        >
          {/* Portrait */}
          <div
            className="relative overflow-hidden"
            style={{ aspectRatio: "3/4" }}
            data-cursor-view
          >
            <Image
              src="/images/arquitecto.png"
              alt="Arq. Valentín Bravo"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-center"
              style={{ filter: "grayscale(40%) brightness(0.78) contrast(1.05)" }}
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 50%, rgba(9,8,10,0.55) 100%)",
              }}
            />
            {/* Corner accent */}
            <div
              className="absolute bottom-0 left-0 pointer-events-none"
              style={{
                width: "2.5rem",
                height: "2.5rem",
                borderBottom: "1px solid var(--gold)",
                borderLeft: "1px solid var(--gold)",
              }}
            />
          </div>

          {/* Formation timeline */}
          <div className="flex flex-col gap-1">
            <span className="eyebrow block mb-5">Formación</span>
            {formation.map((item, i) => (
              <m.div
                key={item.year}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.08 }}
                className="flex gap-5 items-start py-3"
                style={{ borderBottom: "1px solid var(--border-sub)" }}
              >
                <span
                  className="font-cormorant font-light flex-shrink-0"
                  style={{ color: "var(--gold-dim)", fontSize: "0.8125rem", minWidth: "2.75rem" }}
                >
                  {item.year}
                </span>
                <span
                  className="font-dm font-light text-[var(--text-muted)] leading-snug"
                  style={{ fontSize: "0.8125rem" }}
                >
                  {item.item}
                </span>
              </m.div>
            ))}
          </div>
        </m.div>

        {/* Right column — bio + philosophy */}
        <m.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="lg:col-span-7 lg:col-start-6 flex flex-col gap-10"
        >
          {/* Bio — first paragraph large */}
          <div className="flex flex-col gap-6">
            <p
              className="font-cormorant font-light text-[var(--text)] leading-snug"
              style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)", letterSpacing: "-0.01em" }}
            >
              Egresé de FADU-UBA en 2008 y desde entonces trabajé en arquitectura residencial
              en Buenos Aires. Primero en estudios, después por mi cuenta.
            </p>
            <p
              className="font-dm font-light text-[var(--text-muted)] leading-relaxed"
              style={{ fontSize: "0.9375rem" }}
            >
              Me especializo en vivienda de autor y en intervenir edificios existentes —
              departamentos de los 50, PHs deteriorados, casas chorizo en barrios que se están
              transformando. Me interesa lo que ya está ahí: la huella del tiempo, la lógica
              original de la planta, los materiales que quedan cuando sacás el revestimiento.
            </p>
            <p
              className="font-dm font-light text-[var(--text-muted)] leading-relaxed"
              style={{ fontSize: "0.9375rem" }}
            >
              Hice el posgrado en Construcción Sustentable en UBA porque entendí temprano
              que orientación solar y ventilación cruzada no son extras de diseño: son
              decisiones que bajan la factura de luz y hacen que la casa sea confortable
              sin aire acondicionado nueve meses al año.
            </p>
            <p
              className="font-dm font-light text-[var(--text-muted)] leading-relaxed"
              style={{ fontSize: "0.9375rem" }}
            >
              Trabajo de forma independiente desde 2016. Tengo un estudio en Palermo con
              dos colaboradores y manejo entre cuatro y seis proyectos al año para poder
              atender bien cada uno.
            </p>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--border-sub)" }} />

          {/* Philosophy */}
          <div>
            <span className="eyebrow block mb-8">Filosofía de trabajo</span>
            <div className="flex flex-col gap-0 divide-y" style={{ borderColor: "var(--border-sub)" }}>
              {values.map((v, i) => (
                <m.div
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, ease: "easeOut", delay: i * 0.08 }}
                  className="grid grid-cols-1 md:grid-cols-5 gap-4 py-7"
                >
                  <h4
                    className="font-cormorant font-light text-[var(--text)] md:col-span-2"
                    style={{ fontSize: "clamp(1rem, 1.5vw, 1.25rem)", letterSpacing: "-0.01em" }}
                  >
                    {v.title}
                  </h4>
                  <p
                    className="font-dm font-light text-[var(--text-muted)] leading-relaxed md:col-span-3"
                    style={{ fontSize: "0.875rem" }}
                  >
                    {v.body}
                  </p>
                </m.div>
              ))}
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
