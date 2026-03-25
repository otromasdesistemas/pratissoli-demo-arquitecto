"use client";

import { m } from "framer-motion";

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "var(--bg-2)", borderTop: "1px solid var(--border-sub)" }}>

      {/* Main footer body */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 lg:py-20">

        {/* Wordmark */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-14"
          style={{ borderBottom: "1px solid var(--border-sub)", paddingBottom: "2.5rem" }}
        >
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="inline-block group"
          >
            <span
              className="font-cormorant font-light text-[var(--text)] group-hover:text-[var(--gold)] transition-colors duration-400 block"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "0.25em", textTransform: "uppercase", lineHeight: 1 }}
            >
              Valentín Bravo
            </span>
            <span
              className="font-dm font-light text-[var(--text-muted)] block mt-2"
              style={{ fontSize: "0.5625rem", letterSpacing: "0.18em", textTransform: "uppercase" }}
            >
              Arquitectura · Buenos Aires · Matrícula CPAU 23.841
            </span>
          </a>
        </m.div>

        {/* Three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Tagline */}
          <div className="flex flex-col gap-4">
            <p
              className="font-cormorant font-light text-[var(--text-muted)] leading-snug"
              style={{ fontSize: "clamp(1rem, 1.75vw, 1.375rem)", letterSpacing: "-0.01em", maxWidth: "18ch" }}
            >
              Proyectos que se piensan para ser habitados.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <span
              className="eyebrow"
              style={{ fontSize: "0.5625rem", color: "var(--gold-dim)" }}
            >
              Secciones
            </span>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="font-dm font-light text-[var(--text-muted)] hover:text-[var(--text)] transition-colors duration-300 w-fit"
                  style={{ fontSize: "0.8125rem" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <span
              className="eyebrow"
              style={{ fontSize: "0.5625rem", color: "var(--gold-dim)" }}
            >
              Contacto
            </span>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:valentin@bravoarequitectura.com.ar"
                className="font-dm font-light text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors duration-300"
                style={{ fontSize: "0.8125rem" }}
              >
                valentin@bravoarequitectura.com.ar
              </a>
              <a
                href="https://wa.me/5491143210987"
                className="font-dm font-light text-[var(--text-muted)] hover:text-[var(--text)] transition-colors duration-300"
                style={{ fontSize: "0.8125rem" }}
              >
                +54 11 4321-0987
              </a>
              <address
                className="not-italic font-dm font-light text-[var(--text-muted)] leading-snug"
                style={{ fontSize: "0.8125rem" }}
              >
                Gorriti 4200, piso 3<br />
                Palermo, CABA
              </address>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="max-w-7xl mx-auto px-6 lg:px-16 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
        style={{ borderTop: "1px solid var(--border-sub)" }}
      >
        <p
          className="font-dm font-light text-[var(--text-muted)]"
          style={{ fontSize: "0.6875rem", opacity: 0.5 }}
        >
          © {year} Valentín Bravo. Todos los derechos reservados.
        </p>
        <m.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-dm font-light"
          style={{ fontSize: "0.6875rem", color: "var(--gold-dim)", opacity: 0.5 }}
        >
          Desarrollo web por{" "}
          <a
            href="https://pratissolistudio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-100 transition-opacity duration-300"
            style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
          >
            Pratissoli Studio
          </a>
        </m.p>
      </div>
    </footer>
  );
}
