"use client";

import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";

type Stat = {
  value: number;
  suffix: string;
  label: string;
};

const stats: Stat[] = [
  { value: 14, suffix: "+", label: "Años en el oficio" },
  { value: 87, suffix: "", label: "Proyectos entregados" },
  { value: 12400, suffix: "", label: "m² proyectados" },
  { value: 6, suffix: "", label: "Ciudades" },
];

function useCountUp(target: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration, start]);

  return count;
}

function StatItem({ stat, index }: { stat: Stat; index: number }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(stat.value, 1800, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const isLast = index === stats.length - 1;

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.1 }}
      className="flex-1 flex flex-col items-center justify-center py-10 px-6 text-center"
      style={{
        borderRight: isLast ? "none" : "1px solid var(--border-sub)",
      }}
    >
      {/* Number */}
      <div className="flex items-end justify-center gap-0.5 leading-none mb-3">
        <span
          className="font-cormorant text-[var(--gold)]"
          style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)", fontWeight: 500, lineHeight: 1 }}
        >
          {stat.value >= 1000 ? count.toLocaleString("es-AR") : count}
        </span>
        {stat.suffix && (
          <span
            className="font-cormorant text-[var(--gold)]"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 500, lineHeight: 1.1 }}
          >
            {stat.suffix}
          </span>
        )}
      </div>

      {/* Label */}
      <p
        className="font-dm font-light text-[var(--text-muted)] uppercase"
        style={{ fontSize: "0.6875rem", letterSpacing: "0.15em" }}
      >
        {stat.label}
      </p>
    </m.div>
  );
}

export default function Stats() {
  return (
    <section
      id="stats"
      style={{
        background: "var(--bg-2)",
        borderTop: "1px solid var(--border-sub)",
        borderBottom: "1px solid var(--border-sub)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row divide-y sm:divide-y-0"
        style={{ borderColor: "var(--border-sub)" }}
      >
        {stats.map((stat, i) => (
          <StatItem key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </section>
  );
}
