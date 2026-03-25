"use client";

import { useState } from "react";
import Image from "next/image";
import { m } from "framer-motion";

type Project = {
  id: number;
  name: string;
  location: string;
  category: string;
  year: string;
  image: string;
  description: string;
};

const projects: Project[] = [
  {
    id: 1,
    name: "Casa Urquiza",
    location: "Villa Urquiza, CABA",
    category: "Vivienda unifamiliar",
    year: "2023",
    image: "/images/casa-urquiza.png",
    description:
      "Una casa entre medianeras que abre su interior hacia un jardín central. El programa gira alrededor de la luz natural y la circulación fluida entre los ambientes.",
  },
  {
    id: 2,
    name: "PH Chacarita",
    location: "Chacarita, CABA",
    category: "Refacción integral",
    year: "2023",
    image: "/images/ph-chacarita.jpg",
    description:
      "Refacción completa de un PH de los años 40. Se conservó la estructura original y se intervino el espacio para adaptarlo a una pareja joven que trabaja desde casa.",
  },
  {
    id: 3,
    name: "Residencia Devoto",
    location: "Villa Devoto, CABA",
    category: "Ampliación",
    year: "2022",
    image: "/images/residencia-devoto.jpg",
    description:
      "Ampliación en planta alta de una vivienda de los años 60. El nuevo volumen dialoga con la preexistencia sin mimetizarse, sumando dos dormitorios y un estudio.",
  },
  {
    id: 4,
    name: "Loft Palermo",
    location: "Palermo Soho, CABA",
    category: "Reciclaje",
    year: "2022",
    image: "/images/loft-palermo.jpg",
    description:
      "Reconversión de un local comercial en planta baja en vivienda de un ambiente con doble altura. El desafío fue resolver la privacidad sin sacrificar la escala.",
  },
];

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const isEven = index % 2 === 1;
  const [imgHover, setImgHover] = useState(false);

  return (
    <m.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-0 min-h-[420px]"
      style={{ borderBottom: "1px solid var(--border-sub)" }}
    >
      {/* Image column */}
      <div
        className={`relative overflow-hidden lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}
        style={{ minHeight: 320, aspectRatio: "16/10" }}
        data-cursor-view
        onMouseEnter={() => setImgHover(true)}
        onMouseLeave={() => setImgHover(false)}
      >
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out"
          style={{ transform: imgHover ? "scale(1.04)" : "scale(1)" }}
        >
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
            style={{ filter: "brightness(0.8) saturate(0.85)" }}
          />
        </div>

        {/* Year watermark */}
        <span
          className="absolute bottom-5 right-6 font-cormorant font-light pointer-events-none select-none leading-none"
          style={{
            fontSize: "clamp(4rem, 10vw, 8rem)",
            color: "var(--text)",
            opacity: 0.07,
            lineHeight: 1,
          }}
        >
          {project.year}
        </span>
      </div>

      {/* Text column */}
      <div
        className={`lg:col-span-5 flex flex-col justify-center px-8 lg:px-12 py-12 ${isEven ? "lg:order-1" : "lg:order-2"}`}
        style={{ background: "var(--bg)" }}
      >
        {/* Number */}
        <span
          className="font-cormorant font-light text-[var(--gold-dim)] block mb-6 leading-none"
          style={{ fontSize: "0.75rem", letterSpacing: "0.2em" }}
        >
          {String(project.id).padStart(2, "0")}
        </span>

        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="eyebrow" style={{ color: "var(--gold-dim)", fontSize: "0.6rem" }}>
            {project.category} · {project.location}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-cormorant font-light text-[var(--text)] mb-5 leading-tight"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.01em" }}
        >
          {project.name}
        </h3>

        {/* Description */}
        <p
          className="font-dm font-light text-[var(--text-muted)] leading-relaxed mb-8"
          style={{ fontSize: "0.9rem" }}
        >
          {project.description}
        </p>

        {/* Gold line bottom */}
        <div className="flex items-center gap-3">
          <span className="gold-line" style={{ width: "1.5rem" }} />
          <span
            className="font-dm font-light text-[var(--text-muted)] uppercase"
            style={{ fontSize: "0.5625rem", letterSpacing: "0.18em" }}
          >
            {project.year}
          </span>
        </div>
      </div>
    </m.article>
  );
}

export default function Portfolio() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="portfolio" style={{ background: "var(--bg)" }}>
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
            <span className="eyebrow">Portfolio</span>
          </div>
          <h2
            className="font-cormorant font-light text-[var(--text)]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            Obra seleccionada.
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
          Cuatro proyectos que representan el rango de trabajo del estudio: vivienda nueva, refacción, ampliación y reciclaje.
        </m.p>
      </div>

      {/* Projects */}
      <div>
        {projects.map((project, i) => (
          <ProjectRow key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* CTA */}
      <m.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-6 lg:px-16 py-16 flex justify-center"
      >
        <a
          href="#contacto"
          onClick={handleScroll}
          className="font-dm font-light text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors duration-300 flex items-center gap-3"
          style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase" }}
        >
          <span className="gold-line" style={{ width: "1.5rem" }} />
          Hablemos de tu proyecto
          <span>→</span>
        </a>
      </m.div>
    </section>
  );
}
