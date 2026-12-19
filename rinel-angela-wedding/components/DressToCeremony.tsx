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
      const navH = 52;
      const scrollable = Math.max(1, el.offsetHeight - (vh - navH));
      const raw = (navH - r.top) / scrollable;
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

  // Beat 1 -> 2 (0.00 -> 0.28): Front guests -> Drone flies up & behind to show rear-view guests
  const flipToBack = smooth(clamp01((p - 0.1) / 0.16));
  const frontOpacity = 1 - flipToBack;
  const frontScale = 1 - flipToBack * 0.12;
  const frontY = flipToBack * 18;

  // Rear-view guests appear as drone climbs behind them (0.14 -> 0.44), standing on the church pavement, then drone flies down past them
  const backIn = smooth(clamp01((p - 0.14) / 0.14));
  const flyDownPast = smooth(clamp01((p - 0.4) / 0.22));
  const backOpacity = backIn * (1 - smooth(clamp01((p - 0.46) / 0.16)));
  const backScale = 0.74 - smooth(clamp01((p - 0.22) / 0.18)) * 0.08 + flyDownPast * 0.62;
  const backY = 92 + flyDownPast * 125;

  // Beat 2 -> 3 -> 4: Church is enlarged behind the guests' backs so their feet sit on its pavement, then doors open & zoom inside
  const churchRise = smooth(clamp01((p - 0.12) / 0.3));
  const enterDoors = smooth(clamp01((p - 0.72) / 0.26));
  const churchScale = 0.86 + churchRise * 0.34 + enterDoors * 1.9;
  const churchY = (1 - churchRise) * -16;
  const churchRotateX = (1 - churchRise) * 12 + tilt.y * -3;
  const churchRotateY = tilt.x * 4;
  const churchOpacity = smooth(clamp01((p - 0.1) / 0.14)) * (1 - smooth(clamp01((p - 0.88) / 0.12)));

  // Floating Ceremony Venue title: appears earlier and stays visible much longer before entering the church
  const titleIn = smooth(clamp01((p - 0.24) / 0.14));
  const titleOut = 1 - smooth(clamp01((p - 0.74) / 0.12));
  const titleOpacity = titleIn * titleOut;
  const titleY = (1 - titleIn) * 18 - smooth(clamp01((p - 0.74) / 0.12)) * 24;

  // Arched doors open + interior zooms forward
  const doorOpen = smooth(clamp01((p - 0.66) / 0.22));
  const doorAngle = doorOpen * 115;
  const interiorIn = smooth(clamp01((p - 0.76) / 0.24));
  const interiorScale = 0.58 + interiorIn * 0.46;

  return (
    <div className="dress-ceremony-journey">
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

      <div
        ref={trackRef}
        className={reducedMotion ? "drone-track reduced" : "drone-track"}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="drone-viewport">
          {/* Layer 1: Church Interior (zooms forward from inside the doors) */}
          <div
            className="drone-layer drone-interior"
            aria-hidden
            style={{
              opacity: interiorIn * 0.58,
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
              transform: `perspective(1200px) translate3d(0, ${churchY.toFixed(1)}px, 0) rotateX(${churchRotateX.toFixed(2)}deg) rotateY(${churchRotateY.toFixed(2)}deg) scale(${churchScale.toFixed(3)})`,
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

          {/* Layer 3: Floating Ceremony Venue Title on top of the church */}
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

          {/* Layer 4a: Foreground Guests (Front View) */}
          <div
            className="drone-layer drone-guests"
            style={{
              opacity: frontOpacity,
              transform: `translate3d(${(tilt.x * 8).toFixed(1)}px, ${frontY.toFixed(1)}px, 0) scale(${frontScale.toFixed(3)})`,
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

          {/* Layer 4b: Guests Seen From Behind (drone flies up behind them toward the church) */}
          <div
            className="drone-layer drone-guests"
            aria-hidden
            style={{
              opacity: backOpacity,
              transform: `translate3d(${(tilt.x * 6).toFixed(1)}px, ${backY.toFixed(1)}px, 0) scale(${backScale.toFixed(3)})`,
            }}
          >
            <div className="art-stage guests-stage">
              <Image
                className="art-img"
                src="/images/dress-code-guests-back.png"
                alt=""
                width={1152}
                height={864}
              />
            </div>
          </div>

          <p className="drone-cue" aria-hidden style={{ opacity: p < 0.9 ? 0.78 : 0 }}>
            {p < 0.16
              ? "Scroll to follow the guests"
              : p < 0.44
                ? "Rising behind the guests toward the parish"
                : p < 0.66
                  ? "Descending to Our Lady of Fatima Parish"
                  : "Opening the doors — stepping inside"}
          </p>
        </div>
      </div>
    </div>
  );
}
