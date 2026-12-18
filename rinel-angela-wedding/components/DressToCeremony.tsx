"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CEREMONY, DRESS_CODE } from "@/lib/content";

const SWATCH_NAMES: Record<string, string> = {
  "#d6bd9f": "Warm Sand",
  "#d7a687": "Peach Terracotta",
  "#f1ddcd": "Soft Champagne",
  "#9f5830": "Rust Sienna",
  "#86462a": "Rich Espresso",
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export default function DressToCeremony() {
  const [activeColor, setActiveColor] = useState<string>(DRESS_CODE.colors[0]);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const journeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduced);
    if (reduced) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = journeyRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Smoothly spans from dress code entering center to scrolling past the church doors
      const raw = (vh * 0.55 - r.top) / Math.max(1, r.height - vh * 0.25);
      setProgress(clamp01(raw));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  }

  function handlePointerLeave() {
    setTilt({ x: 0, y: 0 });
  }

  // Phase 1 (0 -> 0.45): guests walk down toward the church & path draws
  const walkProgress = clamp01(progress / 0.45);
  const guestShiftY = walkProgress * 56;
  const guestScale = 1 - walkProgress * 0.18;
  const pathDashOffset = 220 * (1 - clamp01((progress - 0.08) / 0.35));

  // Phase 2 (0.25 -> 0.65): church comes into view with 3D perspective angle & floating text
  const churchApproach = clamp01((progress - 0.22) / 0.38);
  const churchAngleX = (1 - churchApproach) * 9 + tilt.y * -4;
  const churchAngleY = tilt.x * 5;

  // Phase 3 (0.62 -> 1.0): church doors swing open as you scroll down toward Entourage
  const doorOpen = clamp01((progress - 0.6) / 0.35);
  const doorAngle = doorOpen * 112;
  const portalZoom = 1 + doorOpen * 0.14;

  const fgY = (1 - churchApproach) * -18 + tilt.y * 7 - doorOpen * 20;
  const fgX = tilt.x * 7;

  return (
    <div ref={journeyRef} className="dress-ceremony-journey">
      <section className="detail dress-section">
        <h2>Dress Code</h2>
        <p className="dress-text">{DRESS_CODE.text}</p>

        <ul className="swatches" aria-label="Dress code colors">
          {DRESS_CODE.colors.map((c) => {
            const active = activeColor === c;
            const label = SWATCH_NAMES[c] ?? c;
            return (
              <li key={c}>
                <button
                  type="button"
                  className={active ? "swatch-btn active" : "swatch-btn"}
                  style={{ background: c }}
                  aria-label={`Preview ${label} (${c})`}
                  aria-pressed={active}
                  onMouseEnter={() => setActiveColor(c)}
                  onFocus={() => setActiveColor(c)}
                  onClick={() => setActiveColor(c)}
                />
              </li>
            );
          })}
        </ul>

        <p className="swatch-caption" aria-live="polite">
          <span className="swatch-dot" style={{ background: activeColor }} aria-hidden />
          {SWATCH_NAMES[activeColor] ?? activeColor}
        </p>

        <div
          className="art-stage guests-stage"
          style={{
            transform: `translate3d(0, ${guestShiftY.toFixed(1)}px, 0) scale(${guestScale.toFixed(3)})`,
          }}
        >
          <div className="art-aura" style={{ background: activeColor }} aria-hidden />
          <Image
            className="art-img"
            src="/images/dress-code-guests.png"
            alt="Illustrated wedding guests wearing sand beige, champagne, terracotta, and espresso attire"
            width={1152}
            height={864}
          />
        </div>
      </section>

      <div className="journey-bridge" aria-hidden>
        <svg className="journey-path" viewBox="0 0 120 140" fill="none">
          <path
            d="M60 4 C 34 38, 86 92, 60 136"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="5 6"
            strokeLinecap="round"
            style={{
              strokeDashoffset: pathDashOffset,
              opacity: 0.25 + walkProgress * 0.6,
            }}
          />
          <circle
            cx="60"
            cy="136"
            r="3"
            fill="currentColor"
            style={{ opacity: churchApproach }}
          />
        </svg>
        <span
          className="journey-note"
          style={{ opacity: clamp01((progress - 0.14) / 0.25) * 0.85 }}
        >
          Walking together to the ceremony
        </span>
      </div>

      <section
        className="detail ceremony-section ceremony-depth"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div
          className="ceremony-foreground"
          style={{
            opacity: 0.35 + churchApproach * 0.65,
            transform: `translate3d(${fgX.toFixed(1)}px, ${fgY.toFixed(1)}px, 0)`,
          }}
        >
          <h2>Ceremony Venue</h2>
          <p className="venue-name">{CEREMONY.name}</p>
          <p className="venue-place">{CEREMONY.place}</p>
        </div>

        <div
          className="church-portal-stage"
          style={{
            opacity: 0.3 + churchApproach * 0.7,
            transform: `perspective(1100px) rotateX(${churchAngleX.toFixed(2)}deg) rotateY(${churchAngleY.toFixed(2)}deg) scale(${(0.92 + churchApproach * 0.08) * portalZoom})`,
          }}
        >
          <Image
            className="church-exterior-img"
            src="/images/ceremony-venue.png"
            alt="Watercolor illustration of Our Lady of Fatima Parish"
            width={1152}
            height={864}
          />

          {/* 3D Arched Wooden Doors aligned over the parish entrance */}
          <div className="church-doorway" aria-hidden>
            <div
              className="doorway-glow"
              style={{ opacity: doorOpen }}
            >
              <Image
                className="doorway-interior-peek"
                src="/images/church-interior.png"
                alt=""
                width={864}
                height={1152}
              />
            </div>
            <div
              className="church-door church-door-l"
              style={{ transform: `rotateY(${-doorAngle.toFixed(1)}deg)` }}
            />
            <div
              className="church-door church-door-r"
              style={{ transform: `rotateY(${doorAngle.toFixed(1)}deg)` }}
            />
          </div>
        </div>

        <p
          className="door-hint"
          aria-hidden
          style={{ opacity: clamp01((churchApproach - 0.5) * 2) * (1 - doorOpen * 0.85) }}
        >
          Scroll down to step inside
        </p>
      </section>
    </div>
  );
}
