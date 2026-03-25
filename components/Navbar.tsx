"use client";

import { useEffect, useState } from "react";
import { m, AnimatePresence } from "framer-motion";

const links = [
  { label: "Servicios", href: "#servicios" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sobre mí", href: "#sobre-mi" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, menuOpen ? 400 : 0);
  };

  return (
    <>
      <m.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(9,8,10,0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border-sub)" : "1px solid transparent",
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex flex-col leading-none group"
          >
            <span
              className="font-cormorant font-light text-[var(--text)] group-hover:text-[var(--gold)] transition-colors duration-400"
              style={{ fontSize: "1.0625rem", letterSpacing: "0.3em", textTransform: "uppercase" }}
            >
              Valentín Bravo
            </span>
            <span
              className="font-dm font-light mt-0.5 transition-colors duration-500"
              style={{ color: scrolled ? "var(--text-muted)" : "rgba(255,255,255,0.5)" }}
              style={{ fontSize: "0.5625rem", letterSpacing: "0.18em", textTransform: "uppercase" }}
            >
              Arquitectura · Buenos Aires
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="font-dm font-light hover:text-[var(--gold)] transition-colors duration-300"
                style={{
                  fontSize: "0.6875rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: scrolled ? "var(--text-muted)" : "rgba(255,255,255,0.85)",
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={(e) => handleNav(e, "#contacto")}
              className="font-dm font-light text-[var(--gold)] hover:text-[var(--bg)] hover:bg-[var(--gold)] transition-all duration-300 border border-[var(--border)] hover:border-[var(--gold)]"
              style={{
                fontSize: "0.6875rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "0.6rem 1.5rem",
              }}
            >
              Hablemos
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 relative z-[61]"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            <span
              className="block h-px bg-[var(--text)] transition-all duration-300 origin-center"
              style={{
                width: menuOpen ? "1.5rem" : "1.5rem",
                transform: menuOpen ? "translateY(5px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block h-px bg-[var(--text)] transition-all duration-300"
              style={{ width: "1rem", opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block h-px bg-[var(--text)] transition-all duration-300 origin-center"
              style={{
                width: menuOpen ? "1.5rem" : "1.25rem",
                transform: menuOpen ? "translateY(-5px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </nav>
      </m.header>

      {/* Mobile Fullscreen Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center md:hidden"
            style={{ background: "rgba(9,8,10,0.97)", backdropFilter: "blur(20px)" }}
          >
            <nav className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <m.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.35, ease: "easeOut", delay: 0.05 + i * 0.07 }}
                  className="font-cormorant font-light text-[var(--text)] hover:text-[var(--gold)] transition-colors duration-300"
                  style={{ fontSize: "clamp(2rem, 6vw, 3rem)", letterSpacing: "-0.01em" }}
                >
                  {link.label}
                </m.a>
              ))}
              <m.a
                href="#contacto"
                onClick={(e) => handleNav(e, "#contacto")}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.35, ease: "easeOut", delay: 0.33 }}
                className="font-dm font-light text-[var(--gold)] border border-[var(--border)] hover:border-[var(--gold)] transition-all duration-300 mt-4"
                style={{
                  fontSize: "0.6875rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  padding: "0.875rem 2.5rem",
                }}
              >
                Hablemos
              </m.a>
            </nav>

            {/* Bottom label */}
            <m.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="absolute bottom-10 font-dm font-light text-[var(--text-muted)]"
              style={{ fontSize: "0.5625rem", letterSpacing: "0.18em", textTransform: "uppercase" }}
            >
              Valentín Bravo · Arquitectura · Buenos Aires
            </m.p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
