"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "hover" | "view";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      document.documentElement.style.cursor = "auto";
      return;
    }

    let ringX = 0;
    let ringY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMouseMove);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    const interactiveSelector =
      "a, button, [role='button'], input, textarea, select, label";

    const handleHoverIn = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      if (el.closest("[data-cursor-view]")) {
        setMode("view");
      } else {
        setMode("hover");
      }
    };
    const handleHoverOut = () => setMode("default");

    const viewSelector = "[data-cursor-view]";

    const handleViewIn = () => setMode("view");
    const handleViewOut = () => setMode("default");

    const attach = () => {
      document.querySelectorAll<HTMLElement>(interactiveSelector).forEach((el) => {
        el.addEventListener("mouseenter", handleHoverIn);
        el.addEventListener("mouseleave", handleHoverOut);
      });
      document.querySelectorAll<HTMLElement>(viewSelector).forEach((el) => {
        el.addEventListener("mouseenter", handleViewIn);
        el.addEventListener("mouseleave", handleViewOut);
      });
    };

    attach();
    const mutObs = new MutationObserver(attach);
    mutObs.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      mutObs.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isTouchDevice) return null;

  const ringSize = mode === "view" ? 80 : mode === "hover" ? 60 : 36;
  const ringOpacity = mode === "hover" ? 0.8 : mode === "view" ? 0.6 : 0.4;
  const ringBg = mode === "view" ? "rgba(201,167,108,0.12)" : "transparent";

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform transition-opacity duration-300"
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          backgroundColor: "var(--gold)",
          marginLeft: -3,
          marginTop: -3,
          opacity: isVisible ? 1 : 0,
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] will-change-transform flex items-center justify-center"
        style={{
          width: ringSize,
          height: ringSize,
          borderRadius: "50%",
          border: `1px solid rgba(201,167,108,${ringOpacity})`,
          background: ringBg,
          marginLeft: -(ringSize / 2),
          marginTop: -(ringSize / 2),
          opacity: isVisible ? 1 : 0,
          transition:
            "width 0.4s ease, height 0.4s ease, margin 0.4s ease, opacity 0.3s ease, background 0.3s ease, border-color 0.3s ease",
        }}
      >
        {mode === "view" && (
          <span
            ref={labelRef}
            style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontSize: "0.55rem",
              fontWeight: 400,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--gold)",
            }}
          >
            VER
          </span>
        )}
      </div>
    </>
  );
}
