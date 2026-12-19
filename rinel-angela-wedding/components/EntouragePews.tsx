"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  BRIDE_SIDE,
  GROOM_SIDE,
  PARENTS,
  PRINCIPAL_SPONSORS,
  SECONDARY_SPONSORS,
  type Role,
} from "@/lib/content";

function Roles({ roles }: { roles: Role[] }) {
  return (
    <dl className="roles">
      {roles.map((r) => (
        <div key={r.label} className="role">
          <dt>{r.label}</dt>
          {r.names.map((n) => (
            <dd key={n}>{n}</dd>
          ))}
        </div>
      ))}
    </dl>
  );
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

function pewWindow(p: number, start: number, fadeIn: number, fadeOutStart: number, end: number) {
  const enter = smooth(clamp01((p - start) / Math.max(0.01, fadeIn)));
  const exit = smooth(clamp01((p - fadeOutStart) / Math.max(0.01, end - fadeOutStart)));
  return {
    opacity: enter * (1 - exit),
    scale: 0.72 + enter * 0.28 + exit * 0.22,
    y: (1 - enter) * 42 - exit * 40,
    active: enter > 0.15 && exit < 0.85,
  };
}

export default function EntouragePews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduced);
    if (reduced) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const navH = 52;
      const scrollable = Math.max(1, el.offsetHeight - (vh - navH));
      setP(clamp01((navH - r.top) / scrollable));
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

  const leftSponsors = PRINCIPAL_SPONSORS.filter((_, i) => i % 2 === 0);
  const rightSponsors = PRINCIPAL_SPONSORS.filter((_, i) => i % 2 === 1);

  // Camera walks down the center carpet toward the altar (0.00 -> 0.84) with subtle footstep cadence
  const walkT = smooth(clamp01(p / 0.84));
  const stepBob = reducedMotion ? 0 : Math.sin(walkT * Math.PI * 10) * 5 * (1 - clamp01((p - 0.72) / 0.12));
  const stepSway = reducedMotion ? 0 : Math.cos(walkT * Math.PI * 5) * 3 * (1 - clamp01((p - 0.72) / 0.12));
  const interiorScale = 1.0 + walkT * 1.35;
  const interiorOpacity = 1 - smooth(clamp01((p - 0.74) / 0.16));

  // Altar arrival with Priest, Bride, and Groom (0.74 -> 1.00)
  const altarIn = smooth(clamp01((p - 0.74) / 0.2));
  const altarScale = 0.88 + altarIn * 0.14;

  // 4 Pew stops along the carpet (Row 1 starts immediately as you step inside)
  const row1 = pewWindow(p, -0.02, 0.06, 0.16, 0.24);
  const row2 = pewWindow(p, 0.2, 0.07, 0.37, 0.45);
  const row3 = pewWindow(p, 0.41, 0.07, 0.57, 0.65);
  const row4 = pewWindow(p, 0.61, 0.07, 0.72, 0.8);

  return (
    <section
      ref={trackRef}
      className={reducedMotion ? "detail entourage-church aisle-track reduced" : "detail entourage-church aisle-track"}
      aria-label="Entourage"
    >
      <div className="aisle-viewport">
        {/* Background Layer 1: Walking down the church carpet */}
        <div
          className="aisle-bg-layer"
          aria-hidden
          style={{
            opacity: interiorOpacity * 0.72,
            transform: `translate3d(${stepSway.toFixed(1)}px, ${stepBob.toFixed(1)}px, 0) scale(${interiorScale.toFixed(3)})`,
          }}
        >
          <Image
            className="aisle-bg-img"
            src="/images/church-interior.png"
            alt=""
            width={864}
            height={1152}
          />
        </div>

        {/* Background Layer 2: Arrival at the Altar (Priest, Bride & Groom) */}
        <div
          className="aisle-altar-layer"
          style={{
            opacity: altarIn,
            transform: `scale(${altarScale.toFixed(3)})`,
          }}
        >
          <Image
            className="aisle-altar-img"
            src="/images/altar-ceremony.png"
            alt="The bride and groom standing before the priest at the sunlit retablo altar"
            width={1152}
            height={864}
          />
          <div className="altar-caption" style={{ opacity: smooth(clamp01((p - 0.84) / 0.12)) }}>
            <p className="pew-kicker">At the Altar</p>
            <h3>Rinel &amp; Angela Kate</h3>
          </div>
        </div>

        {/* Floating Entourage Header */}
        <header
          className="aisle-header"
          style={{ opacity: 1 - smooth(clamp01((p - 0.72) / 0.12)) }}
        >
          <p className="pew-kicker">Walking Down the Aisle</p>
          <h2>Entourage</h2>
        </header>

        {/* Pop-up Pew Row 1: Parents */}
        <div
          className="aisle-pew-layer"
          style={{
            opacity: row1.opacity,
            transform: `translate3d(0, ${row1.y.toFixed(1)}px, 0) scale(${row1.scale.toFixed(3)})`,
            pointerEvents: row1.active ? "auto" : "none",
          }}
        >
          <h3 className="pew-row-title">Front Pews &middot; Parents</h3>
          <div className="pew-pair">
            <div className="pew-seat pew-left">
              <Roles roles={[PARENTS[0]]} />
            </div>
            <div className="pew-aisle-gap" aria-hidden />
            <div className="pew-seat pew-right">
              <Roles roles={[PARENTS[1]]} />
            </div>
          </div>
        </div>

        {/* Pop-up Pew Row 2: Bride's & Groom's Entourage */}
        <div
          className="aisle-pew-layer"
          style={{
            opacity: row2.opacity,
            transform: `translate3d(0, ${row2.y.toFixed(1)}px, 0) scale(${row2.scale.toFixed(3)})`,
            pointerEvents: row2.active ? "auto" : "none",
          }}
        >
          <h3 className="pew-row-title">Side Pews &middot; Bridal &amp; Groom&rsquo;s Party</h3>
          <div className="pew-pair">
            <div className="pew-seat pew-left">
              <h4>Bride&rsquo;s Entourage</h4>
              <Roles roles={BRIDE_SIDE} />
            </div>
            <div className="pew-aisle-gap" aria-hidden />
            <div className="pew-seat pew-right">
              <h4>Groom&rsquo;s Entourage</h4>
              <Roles roles={GROOM_SIDE} />
            </div>
          </div>
        </div>

        {/* Pop-up Pew Row 3: Principal Sponsors */}
        <div
          className="aisle-pew-layer"
          style={{
            opacity: row3.opacity,
            transform: `translate3d(0, ${row3.y.toFixed(1)}px, 0) scale(${row3.scale.toFixed(3)})`,
            pointerEvents: row3.active ? "auto" : "none",
          }}
        >
          <h3 className="pew-row-title">Principal Sponsors</h3>
          <p className="sub">Ninong &amp; Ninang</p>
          <div className="pew-pair">
            <div className="pew-seat pew-left">
              <ul className="pew-list">
                {leftSponsors.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="pew-aisle-gap" aria-hidden />
            <div className="pew-seat pew-right">
              <ul className="pew-list">
                {rightSponsors.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Pop-up Pew Row 4: Secondary Sponsors */}
        <div
          className="aisle-pew-layer"
          style={{
            opacity: row4.opacity,
            transform: `translate3d(0, ${row4.y.toFixed(1)}px, 0) scale(${row4.scale.toFixed(3)})`,
            pointerEvents: row4.active ? "auto" : "none",
          }}
        >
          <h3 className="pew-row-title">Secondary Sponsors</h3>
          <div className="pew-center-seat">
            <Roles roles={SECONDARY_SPONSORS} />
          </div>
        </div>
      </div>
    </section>
  );
}
