"use client";

import { useState } from "react";
import { m } from "framer-motion";

type FormState = {
  nombre: string;
  email: string;
  tipo: string;
  mensaje: string;
};

const contactDetails = [
  {
    label: "Estudio",
    value: "Gorriti 4200, piso 3 · Palermo, CABA",
    href: null,
  },
  {
    label: "Email",
    value: "valentin@bravoarequitectura.com.ar",
    href: "mailto:valentin@bravoarequitectura.com.ar",
  },
  {
    label: "WhatsApp",
    value: "+54 11 4321-0987",
    href: "https://wa.me/5491143210987",
  },
  {
    label: "Horario",
    value: "Lunes a viernes, 9 a 18 hs.",
    href: null,
  },
];

const lineInputStyle: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid var(--border-sub)",
  color: "var(--text)",
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
  fontSize: "0.9375rem",
  fontWeight: 300,
  padding: "0.75rem 0",
  outline: "none",
  transition: "border-color 0.3s ease",
  borderRadius: 0,
};

function LineInput({
  type = "text",
  name,
  placeholder,
  required,
  value,
  onChange,
}: {
  type?: string;
  name: string;
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      required={required}
      value={value}
      onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...lineInputStyle,
        borderBottomColor: focused ? "var(--gold-dim)" : "var(--border-sub)",
      }}
    />
  );
}

function LineTextarea({
  name,
  placeholder,
  rows,
  value,
  onChange,
}: {
  name: string;
  placeholder: string;
  rows: number;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      name={name}
      placeholder={placeholder}
      rows={rows}
      value={value}
      onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...lineInputStyle,
        resize: "none",
        borderBottomColor: focused ? "var(--gold-dim)" : "var(--border-sub)",
      }}
    />
  );
}

function LineSelect({
  name,
  required,
  value,
  onChange,
}: {
  name: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      name={name}
      required={required}
      value={value}
      onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...lineInputStyle,
        appearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%237A746E' strokeWidth='1' fill='none' strokeLinecap='round'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 0 center",
        borderBottomColor: focused ? "var(--gold-dim)" : "var(--border-sub)",
      }}
    >
      <option value="" disabled style={{ background: "var(--bg-3)" }}>
        Seleccioná una opción
      </option>
      <option value="vivienda-nueva" style={{ background: "var(--bg-3)" }}>Vivienda nueva</option>
      <option value="refaccion" style={{ background: "var(--bg-3)" }}>Refacción</option>
      <option value="ampliacion" style={{ background: "var(--bg-3)" }}>Ampliación</option>
      <option value="direccion-obra" style={{ background: "var(--bg-3)" }}>Dirección de obra</option>
      <option value="consulta" style={{ background: "var(--bg-3)" }}>Consulta general</option>
    </select>
  );
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    nombre: "",
    email: "",
    tipo: "",
    mensaje: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      id="contacto"
      style={{ background: "var(--bg)" }}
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
            <span className="eyebrow">Contacto</span>
          </div>
          <h2
            className="font-cormorant font-light text-[var(--text)]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            Hablemos.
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
          Sin compromiso — contame qué tenés en mente y te respondo en menos de 24 horas.
        </m.p>
      </div>

      {/* Body — form + contact info */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12">

        {/* Form column */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          {submitted ? (
            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-5 py-12"
            >
              <div
                className="w-8 h-8 flex items-center justify-center"
                style={{ border: "1px solid var(--border)", borderRadius: "50%" }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 7l3.5 3.5 6.5-7" />
                </svg>
              </div>
              <h3
                className="font-cormorant font-light text-[var(--text)]"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}
              >
                Mensaje recibido.
              </h3>
              <p className="font-dm font-light text-[var(--text-muted)] leading-relaxed" style={{ fontSize: "0.9rem" }}>
                Te respondo a{" "}
                <span style={{ color: "var(--gold)" }}>{form.email}</span>
                {" "}antes de las 24 horas.
              </p>
            </m.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-10">
              {/* Row: nombre + email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="flex flex-col gap-2">
                  <label
                    className="eyebrow"
                    style={{ fontSize: "0.5625rem", color: "var(--text-muted)" }}
                  >
                    Nombre *
                  </label>
                  <LineInput
                    name="nombre"
                    placeholder="Laura Méndez"
                    required
                    value={form.nombre}
                    onChange={handleChange}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    className="eyebrow"
                    style={{ fontSize: "0.5625rem", color: "var(--text-muted)" }}
                  >
                    Email *
                  </label>
                  <LineInput
                    type="email"
                    name="email"
                    placeholder="tu@email.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Tipo de proyecto */}
              <div className="flex flex-col gap-2">
                <label
                  className="eyebrow"
                  style={{ fontSize: "0.5625rem", color: "var(--text-muted)" }}
                >
                  Tipo de proyecto *
                </label>
                <LineSelect
                  name="tipo"
                  required
                  value={form.tipo}
                  onChange={handleChange}
                />
              </div>

              {/* Mensaje */}
              <div className="flex flex-col gap-2">
                <label
                  className="eyebrow"
                  style={{ fontSize: "0.5625rem", color: "var(--text-muted)" }}
                >
                  Contame de tu proyecto
                </label>
                <LineTextarea
                  name="mensaje"
                  rows={4}
                  placeholder="Qué querés hacer, en qué barrio, en qué etapa estás..."
                  value={form.mensaje}
                  onChange={handleChange}
                />
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="font-dm font-light text-[var(--gold)] border border-[var(--border)] hover:border-[var(--gold)] hover:bg-[rgba(201,167,108,0.06)] transition-all duration-300 flex items-center gap-3"
                  style={{
                    fontSize: "0.6875rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    padding: "0.875rem 2rem",
                    opacity: loading ? 0.6 : 1,
                  }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="7" cy="7" r="5" strokeDasharray="20" strokeDashoffset="7" />
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensaje
                      <span>→</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </m.div>

        {/* Contact info column */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="lg:col-span-4 lg:col-start-9 flex flex-col gap-0 divide-y"
          style={{ borderColor: "var(--border-sub)" }}
        >
          {contactDetails.map((detail) => (
            <div key={detail.label} className="flex flex-col gap-1.5 py-6">
              <span
                className="eyebrow"
                style={{ fontSize: "0.5625rem", color: "var(--gold-dim)" }}
              >
                {detail.label}
              </span>
              {detail.href ? (
                <a
                  href={detail.href}
                  className="font-dm font-light text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors duration-300 leading-snug"
                  style={{ fontSize: "0.875rem" }}
                >
                  {detail.value}
                </a>
              ) : (
                <span
                  className="font-dm font-light text-[var(--text-muted)] leading-snug"
                  style={{ fontSize: "0.875rem" }}
                >
                  {detail.value}
                </span>
              )}
            </div>
          ))}

          {/* Map thumbnail */}
          <div
            className="relative overflow-hidden mt-2"
            style={{ height: 180, border: "1px solid var(--border-sub)" }}
          >
            <div
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                background: "linear-gradient(to bottom, transparent 60%, rgba(9,8,10,0.4) 100%)",
              }}
            />
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.247!2d-58.4291!3d-34.5887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb59e9c93c8a5%3A0x0!2sGorriti+4200%2C+Palermo%2C+Buenos+Aires!5e0!3m2!1ses!2sar!4v1700000000000"
              width="100%"
              height="100%"
              style={{
                border: 0,
                position: "absolute",
                inset: 0,
                filter: "grayscale(100%) invert(92%) contrast(80%) brightness(65%)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Estudio Valentín Bravo — Gorriti 4200, Palermo"
            />
          </div>
        </m.div>
      </div>
    </section>
  );
}
