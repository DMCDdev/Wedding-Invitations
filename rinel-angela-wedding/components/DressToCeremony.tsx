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
  const journeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      // 0 when the top of the journey reaches 65% of viewport; 1 when venue illustration is well in view
      const raw = (vh * 0.65 - r.top) / Math.max(1, r.height * 0.62);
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

  const guestShiftY = progress * 22;
  const guestScale = 1 - progress * 0.04;
  const pathDashOffset = 220 * (1 - clamp01((progress - 0.15) / 0.55));
  const venueReveal = clamp01((progress - 0.35) / 0.45);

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
            src="/images/dress-code-guests.jpg"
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
              opacity: 0.25 + clamp01(progress * 1.4) * 0.55,
            }}
          />
          <circle
            cx="60"
            cy="136"
            r="3"
            fill="currentColor"
            style={{ opacity: venueReveal }}
          />
        </svg>
        <span
          className="journey-note"
          style={{ opacity: clamp01((progress - 0.25) / 0.35) * 0.85 }}
        >
          Onward to the ceremony
        </span>
      </div>

      <section className="detail ceremony-section">
        <h2>Ceremony Venue</h2>
        <div
          className="art-stage venue-stage"
          style={{
            opacity: 0.25 + venueReveal * 0.75,
            transform: `translate3d(0, ${((1 - venueReveal) * 24).toFixed(1)}px, 0) scale(${(0.96 + venueReveal * 0.04).toFixed(3)})`,
          }}
        >
          <Image
            className="art-img"
            src="/images/ceremony-venue.jpg"
            alt="Watercolor illustration of Our Lady of Fatima Parish"
            width={1152}
            height={864}
          />
        </div>
        <p className="venue-name">{CEREMONY.name}</p>
        <p className="venue-place">{CEREMONY.place}</p>
      </section>
    </div>
  );
}
