"use client";

import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import Image from "next/image";

/* ─── Canvas: sparse diagonal breathing lines ─── */
function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    let W = 0;
    let H = 0;
    let visible = true;
    let time = 0;

    const visObs = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; },
      { threshold: 0 }
    );
    visObs.observe(canvas);

    type Line = {
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      phase: number;
      speed: number;
    };

    const lines: Line[] = [];
    const COUNT = 12;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    const init = () => {
      lines.length = 0;
      for (let i = 0; i < COUNT; i++) {
        const startX = Math.random() * W * 1.5 - W * 0.25;
        lines.push({
          x1: startX,
          y1: 0,
          x2: startX - H * 0.6,
          y2: H,
          phase: Math.random() * Math.PI * 2,
          speed: 0.003 + Math.random() * 0.003,
        });
      }
    };

    const draw = () => {
      if (!visible) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      time += 1;
      ctx.clearRect(0, 0, W, H);

      for (const line of lines) {
        const breath = 0.5 + 0.5 * Math.sin(time * line.speed + line.phase);
        const alpha = 0.015 + breath * 0.025;

        ctx.beginPath();
        ctx.moveTo(line.x1, line.y1);
        ctx.lineTo(line.x2, line.y2);
        ctx.strokeStyle = `rgba(201,167,108,${alpha})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(() => { resize(); init(); });
    ro.observe(canvas);

    resize();
    init();
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      visObs.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

/* ─── Scroll drip indicator ─── */
function ScrollDrip() {
  return (
    <div className="hidden lg:flex flex-col items-center gap-3 absolute bottom-10 right-10">
      <span
        className="eyebrow"
        style={{
          writingMode: "vertical-rl",
          letterSpacing: "0.2em",
          color: "var(--text-muted)",
          fontSize: "0.5625rem",
        }}
      >
        scroll
      </span>
      <div
        className="relative overflow-hidden"
        style={{ width: 1, height: 56 }}
      >
        <m.div
          className="absolute inset-x-0 top-0"
          style={{ height: "100%", background: "var(--gold-dim)" }}
          animate={{ y: ["-100%", "100%"] }}
          transition={{ duration: 1.8, ease: "linear", repeat: Infinity, repeatDelay: 0.4 }}
        />
      </div>
    </div>
  );
}

/* ─── Headline line animation ─── */
const lineVariants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 1.0,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.5 + i * 0.15,
    },
  }),
};

const fadeUp = (delay: number) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", delay },
  },
});

export default function Hero() {
  const headlineLines = ["Arquitectura que", "se habita,", "no que se muestra."];
  const [arrowHover, setArrowHover] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative h-screen min-h-[600px] overflow-hidden"
    >
      {/* Background image with blur */}
      <div className="absolute inset-0" style={{ filter: "blur(3px)", transform: "scale(1.05)" }}>
        <Image
          src="/images/wallpaperflare.com_wallpaper.jpg"
          alt="Proyecto de arquitectura"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          style={{ filter: "brightness(0.55) saturate(0.8)" }}
        />
      </div>

      {/* Dark overlay — uniform dark so text is always legible */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(9,8,10,0.55)",
        }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, var(--bg))" }}
      />

      <HeroCanvas />

      {/* Content — center-left */}
      <div className="absolute inset-0 flex flex-col justify-center pt-20 px-6 lg:px-16 max-w-5xl">
        {/* Eyebrow */}
        <m.div
          variants={fadeUp(0.3)}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-3 mb-8"
        >
          <span className="gold-line" />
          <span className="eyebrow">Estudio · Buenos Aires · CABA</span>
        </m.div>

        {/* Headline */}
        <div className="mb-8">
          {headlineLines.map((line, i) => (
            <div key={i} className="overflow-hidden leading-none">
              <m.h1
                custom={i}
                variants={lineVariants}
                initial="hidden"
                animate="visible"
                className="font-cormorant font-light text-[var(--text)] block leading-[0.95]"
                style={{ fontSize: "clamp(3.5rem, 8vw, 6.5rem)", letterSpacing: "-0.02em" }}
              >
                {line}
              </m.h1>
            </div>
          ))}
        </div>

        {/* Subhead */}
        <m.p
          variants={fadeUp(1.1)}
          initial="hidden"
          animate="visible"
          className="font-dm font-light max-w-md mb-10 leading-relaxed"
          style={{ color: "rgba(255,255,255,0.7)" }}
          style={{ fontSize: "0.9375rem" }}
        >
          Diseño y dirección de obra para viviendas en CABA y GBA.
          Cada proyecto parte de entender cómo vivís.
        </m.p>

        {/* CTA */}
        <m.div
          variants={fadeUp(1.25)}
          initial="hidden"
          animate="visible"
        >
          <a
            href="#portfolio"
            onClick={(e) => handleScroll(e, "#portfolio")}
            onMouseEnter={() => setArrowHover(true)}
            onMouseLeave={() => setArrowHover(false)}
            className="inline-flex items-center gap-2 font-dm font-light hover:text-[var(--gold)] transition-colors duration-300"
            style={{ color: "rgba(255,255,255,0.9)" }}
            style={{ fontSize: "0.8125rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            <span>Ver portfolio</span>
            <span
              className="inline-block transition-transform duration-300"
              style={{ transform: arrowHover ? "translateX(6px)" : "translateX(0)" }}
            >
              →
            </span>
          </a>
        </m.div>
      </div>

      <ScrollDrip />
    </section>
  );
}
