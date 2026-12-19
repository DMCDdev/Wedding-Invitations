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
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function DressToCeremony() {
  const [activeColor, setActiveColor] = useState<string>(DRESS_CODE.colors[0]);
  const [p, setP] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduced);
    if (reduced) {
      setP(0.5);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = Math.max(1, el.offsetHeight - vh);
      const raw = -r.top / scrollable;
      setP(clamp01(raw));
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

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    });
  }

  function handlePointerLeave() {
    setTilt({ x: 0, y: 0 });
  }

  // Camera timeline p in [0, 1]:
  // 0.00 - 0.35: Guests in foreground; drone starts pushing past them
  const passGuests = smooth(clamp01((p - 0.08) / 0.3));
  const guestsScale = 1 + passGuests * 0.45;
  const guestsY = passGuests * 48;
  const guestsOpacity = 1 - smooth(clamp01((p - 0.22) / 0.2));

  // 0.16 - 0.60: Drone rises/tilts to reveal Our Lady of Fatima Parish + floating title
  const revealChurch = smooth(clamp01((p - 0.14) / 0.34));
  const approachDoors = smooth(clamp01((p - 0.54) / 0.36));
  const churchScale = 0.72 + revealChurch * 0.3 + approachDoors * 1.45;
  const churchRotateX = (1 - revealChurch) * 11 + tilt.y * -3;
  const churchRotateY = tilt.x * 4;
  const churchOpacity = revealChurch * (1 - smooth(clamp01((p - 0.84) / 0.15)));

  // Floating Ceremony Venue title
  const titleIn = smooth(clamp01((p - 0.2) / 0.18));
  const titleOut = 1 - smooth(clamp01((p - 0.58) / 0.16));
  const titleOpacity = titleIn * titleOut;
  const titleY = (1 - titleIn) * 24 - smooth(clamp01((p - 0.58) / 0.16)) * 28;

  // 0.52 - 0.88: Arched doors swing open + interior peeks & zooms forward
  const doorOpen = smooth(clamp01((p - 0.5) / 0.28));
  const doorAngle = doorOpen * 114;
  const interiorIn = smooth(clamp01((p - 0.62) / 0.32));
  const interiorScale = 0.68 + interiorIn * 0.36;

  return (
    <div className="dress-ceremony-journey">
      {/* Dress Code Header & Interactive Swatches */}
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
      </section>

      {/* Sticky 3D Drone Camera Fly-Through Track */}
      <div
        ref={trackRef}
        className={reducedMotion ? "drone-track reduced" : "drone-track"}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="drone-viewport">
          {/* Layer 1: Church Interior (zooms forward as doors open) */}
          <div
            className="drone-layer drone-interior"
            aria-hidden
            style={{
              opacity: interiorIn * 0.52,
              transform: `translate3d(${(tilt.x * -4).toFixed(1)}px, ${(tilt.y * -4).toFixed(1)}px, 0) scale(${interiorScale.toFixed(3)})`,
            }}
          >
            <Image
              className="drone-art-img"
              src="/images/church-interior.png"
              alt=""
              width={864}
              height={1152}
            />
          </div>

          {/* Layer 2: Church Exterior + 3D Arched Opening Doors */}
          <div
            className="drone-layer drone-church"
            style={{
              opacity: churchOpacity,
              transform: `perspective(1200px) rotateX(${churchRotateX.toFixed(2)}deg) rotateY(${churchRotateY.toFixed(2)}deg) scale(${churchScale.toFixed(3)})`,
            }}
          >
            <div className="church-portal-stage">
              <Image
                className="church-exterior-img"
                src="/images/ceremony-venue.png"
                alt="Watercolor illustration of Our Lady of Fatima Parish"
                width={1152}
                height={864}
              />

              <div className="church-doorway" aria-hidden>
                <div className="doorway-glow" style={{ opacity: doorOpen }}>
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
          </div>

          {/* Layer 3: Floating Ceremony Venue Title */}
          <div
            className="drone-layer drone-title"
            style={{
              opacity: titleOpacity,
              transform: `translate3d(${(tilt.x * 7).toFixed(1)}px, ${(titleY + tilt.y * 5).toFixed(1)}px, 0)`,
            }}
          >
            <div className="ceremony-foreground">
              <h2>Ceremony Venue</h2>
              <p className="venue-name">{CEREMONY.name}</p>
              <p className="venue-place">{CEREMONY.place}</p>
            </div>
          </div>

          {/* Layer 4: Foreground Walking Guests (drone flies past them) */}
          <div
            className="drone-layer drone-guests"
            style={{
              opacity: guestsOpacity,
              transform: `translate3d(${(tilt.x * 8).toFixed(1)}px, ${guestsY.toFixed(1)}px, 0) scale(${guestsScale.toFixed(3)})`,
            }}
          >
            <div className="art-stage guests-stage">
              <div className="art-aura" style={{ background: activeColor }} aria-hidden />
              <Image
                className="art-img"
                src="/images/dress-code-guests.png"
                alt="Illustrated wedding guests wearing sand beige, champagne, terracotta, and espresso attire"
                width={1152}
                height={864}
              />
            </div>
          </div>

          {/* Subtle Camera Scroll Cue */}
          <p
            className="drone-cue"
            aria-hidden
            style={{ opacity: p < 0.85 ? 0.75 : 0 }}
          >
            {p < 0.25
              ? "Scroll to follow the guests to the church"
              : p < 0.58
                ? "Approaching Our Lady of Fatima Parish"
                : "Stepping inside the ceremony"}
          </p>
        </div>
      </div>
    </div>
  );
}
