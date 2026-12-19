"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  BRIDE_SIDE,
  CEREMONY,
  DRESS_CODE,
  GROOM_SIDE,
  PARENTS,
  PRINCIPAL_SPONSORS,
  RECEPTION,
  SECONDARY_SPONSORS,
  type Role,
} from "@/lib/content";

const SWATCH_NAMES: Record<string, string> = {
  "#d6bd9f": "Warm Sand",
  "#d7a687": "Peach Terracotta",
  "#f1ddcd": "Soft Champagne",
  "#9f5830": "Rust Sienna",
  "#86462a": "Rich Espresso",
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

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

function pewWindow(p: number, start: number, fadeIn: number, fadeOutStart: number, end: number) {
  const enter = smooth(clamp01((p - start) / Math.max(0.01, fadeIn)));
  const exit = smooth(clamp01((p - fadeOutStart) / Math.max(0.01, end - fadeOutStart)));
  return {
    opacity: enter * (1 - exit),
    scale: 0.76 + enter * 0.24 + exit * 0.18,
    y: (1 - enter) * 36 - exit * 34,
    active: enter > 0.15 && exit < 0.85,
  };
}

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
      setP(clamp01(-r.top / scrollable));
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

  const leftSponsors = PRINCIPAL_SPONSORS.filter((_, i) => i % 2 === 0);
  const rightSponsors = PRINCIPAL_SPONSORS.filter((_, i) => i % 2 === 1);

  // --- ACT 1: Front Guests -> Rear-View Guests on Church Pavement (0.00 -> 0.19) ---
  const flipToBack = smooth(clamp01((p - 0.03) / 0.05));
  const frontOpacity = 1 - flipToBack;
  const frontScale = 1 - flipToBack * 0.12;
  const frontY = flipToBack * 18;

  const backIn = smooth(clamp01((p - 0.05) / 0.05));
  const flyDownPast = smooth(clamp01((p - 0.14) / 0.07));
  const backOpacity = backIn * (1 - smooth(clamp01((p - 0.15) / 0.06)));
  const backScale = 0.74 - smooth(clamp01((p - 0.08) / 0.06)) * 0.08 + flyDownPast * 0.62;
  const backY = 92 + flyDownPast * 125;

  // --- ACT 2: Church Enlarges -> Floating Venue Text -> Doors Open & Enter (0.04 -> 0.31) ---
  const churchRise = smooth(clamp01((p - 0.04) / 0.1));
  const enterDoors = smooth(clamp01((p - 0.23) / 0.08));
  const churchScale = 0.86 + churchRise * 0.34 + enterDoors * 2.8;
  const churchY = (1 - churchRise) * -16 + enterDoors * 32;
  const churchRotateX = (1 - churchRise) * 12 + tilt.y * -3;
  const churchRotateY = tilt.x * 4;
  const churchOpacity = smooth(clamp01((p - 0.03) / 0.05)) * (1 - smooth(clamp01((p - 0.27) / 0.04)));

  const titleIn = smooth(clamp01((p - 0.08) / 0.05));
  const titleOut = 1 - smooth(clamp01((p - 0.23) / 0.04));
  const titleOpacity = titleIn * titleOut;
  const titleY = (1 - titleIn) * 18 - smooth(clamp01((p - 0.23) / 0.04)) * 24;

  const doorOpen = smooth(clamp01((p - 0.21) / 0.07));
  const doorAngle = doorOpen * 115;

  // --- ACT 3: Full-Background 16:9 Watercolor Interior Carpet Walk (0.285 -> 0.62) ---
  const interiorIn = smooth(clamp01((p - 0.285) / 0.045));
  const interiorOut = 1 - smooth(clamp01((p - 0.58) / 0.06));
  const walkT = smooth(clamp01((p - 0.31) / 0.29));
  const stepBob = reducedMotion ? 0 : Math.sin(walkT * Math.PI * 10) * 4 * (1 - clamp01((p - 0.56) / 0.06));
  const stepSway = reducedMotion ? 0 : Math.cos(walkT * Math.PI * 5) * 2.5 * (1 - clamp01((p - 0.56) / 0.06));
  const interiorScale = 1.0 + walkT * 0.72;
  const interiorOpacity = interiorIn * 0.9 * interiorOut;

  // Entourage intro appears cleanly AFTER church exterior fades out (0.31 -> 0.37), then row1 starts at 0.37 (zero overlap)
  const entourageIntroIn = smooth(clamp01((p - 0.3) / 0.03));
  const entourageIntroOut = 1 - smooth(clamp01((p - 0.35) / 0.025));
  const entourageIntroOpacity = entourageIntroIn * entourageIntroOut;
  const entourageIntroY = (1 - entourageIntroIn) * 18 - smooth(clamp01((p - 0.35) / 0.025)) * 20;

  const row1 = pewWindow(p, 0.37, 0.025, 0.41, 0.44);
  const row2 = pewWindow(p, 0.43, 0.025, 0.48, 0.51);
  const row3 = pewWindow(p, 0.5, 0.025, 0.54, 0.57);
  const row4 = pewWindow(p, 0.56, 0.025, 0.59, 0.62);

  // --- ACT 4: Full-Screen Altar with Priest, Bride & Groom (0.59 -> 0.70) ---
  const altarIn = smooth(clamp01((p - 0.59) / 0.06));
  const altarOut = 1 - smooth(clamp01((p - 0.67) / 0.05));
  const altarOpacity = altarIn * altarOut;
  const altarScale = 1.0 + altarIn * 0.08;

  // --- ACT 5: Groom May Now Kiss the Bride + Our Story in front (0.67 -> 0.83) ---
  const kissIn = smooth(clamp01((p - 0.67) / 0.06));
  const kissOut = 1 - smooth(clamp01((p - 0.79) / 0.05));
  const kissOpacity = kissIn * kissOut;
  const kissScale = 1.0 + smooth(clamp01((p - 0.67) / 0.16)) * 0.08;

  const storyIn = smooth(clamp01((p - 0.69) / 0.05));
  const storyOut = 1 - smooth(clamp01((p - 0.78) / 0.05));
  const storyOpacity = storyIn * storyOut;
  const storyY = (1 - storyIn) * 24 - smooth(clamp01((p - 0.78) / 0.05)) * 24;

  // --- ACT 6: Outside Church Celebration (0.79 -> 0.91) ---
  const celebIn = smooth(clamp01((p - 0.79) / 0.06));
  const celebOut = 1 - smooth(clamp01((p - 0.88) / 0.05));
  const celebOpacity = celebIn * celebOut;
  const celebScale = 1.02 + smooth(clamp01((p - 0.79) / 0.13)) * 0.08;

  // --- ACT 7: Transition to Reception Venue (0.88 -> 1.00) ---
  const recepIn = smooth(clamp01((p - 0.88) / 0.07));
  const recepScale = 1.0 + recepIn * 0.06;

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

      {/* ONE Continuous Sticky 3D Drone Camera Track (Dress Code -> Church -> Altar -> Kiss & Story -> Celebration -> Reception) */}
      <div
        ref={trackRef}
        className={reducedMotion ? "drone-track unified-full reduced" : "drone-track unified-full"}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Scroll anchor for #our-story */}
        <div id="our-story" className="story-anchor" aria-hidden />

        <div className="drone-viewport">
          {/* Layer 1: Full-Background 16:9 Watercolor Church Interior Carpet Walk */}
          <div
            className="aisle-watercolor-stage"
            aria-hidden
            style={{
              opacity: interiorOpacity,
              transform: `translate3d(${(stepSway + tilt.x * -4).toFixed(1)}px, ${(stepBob + tilt.y * -3).toFixed(1)}px, 0) scale(${interiorScale.toFixed(3)})`,
            }}
          >
            <Image
              className="aisle-watercolor-img"
              src="/images/church-interior-wide.jpg"
              alt=""
              width={1344}
              height={756}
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

          {/* Layer 3: Floating Ceremony Venue Title */}
          <div
            className="drone-layer drone-title"
            style={{
              opacity: titleOpacity,
              transform: `translate3d(${(tilt.x * 7).toFixed(1)}px, ${(titleY + tilt.y * 5).toFixed(1)}px, 0)`,
              pointerEvents: titleOpacity > 0.25 ? "auto" : "none",
            }}
          >
            <div className="ceremony-foreground">
              <h2>Ceremony Venue</h2>
              <p className="venue-name">{CEREMONY.name}</p>
              <p className="venue-place">{CEREMONY.place}</p>
              <a
                className="venue-map-btn"
                href={CEREMONY.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View in Google Maps
              </a>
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

          {/* Layer 4b: Guests Seen From Behind */}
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

          {/* Layer 5: Entourage Intro + 4 Pop-Up Pew Seats */}
          <div
            className="drone-layer drone-entourage-intro"
            aria-hidden={entourageIntroOpacity < 0.05}
            style={{
              opacity: entourageIntroOpacity,
              transform: `translate3d(${(tilt.x * 5).toFixed(1)}px, ${(entourageIntroY + tilt.y * 4).toFixed(1)}px, 0)`,
            }}
          >
            <div className="ceremony-foreground">
              <h2>Entourage</h2>
              <p className="pew-kicker">Scroll down to walk down the aisle</p>
            </div>
          </div>

          <div className="drone-layer drone-pew-layer" style={{ pointerEvents: row1.active ? "auto" : "none" }}>
            <div
              className="aisle-pew-layer"
              style={{
                opacity: row1.opacity,
                transform: `translate3d(0, ${row1.y.toFixed(1)}px, 0) scale(${row1.scale.toFixed(3)})`,
              }}
            >
              <h3 className="pew-row-title">Front Pews &middot; Parents</h3>
              <div className="pew-pair">
                <div className="pew-seat pew-left"><Roles roles={[PARENTS[0]]} /></div>
                <div className="pew-aisle-gap" aria-hidden />
                <div className="pew-seat pew-right"><Roles roles={[PARENTS[1]]} /></div>
              </div>
            </div>
          </div>

          <div className="drone-layer drone-pew-layer" style={{ pointerEvents: row2.active ? "auto" : "none" }}>
            <div
              className="aisle-pew-layer"
              style={{
                opacity: row2.opacity,
                transform: `translate3d(0, ${row2.y.toFixed(1)}px, 0) scale(${row2.scale.toFixed(3)})`,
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
          </div>

          <div className="drone-layer drone-pew-layer" style={{ pointerEvents: row3.active ? "auto" : "none" }}>
            <div
              className="aisle-pew-layer"
              style={{
                opacity: row3.opacity,
                transform: `translate3d(0, ${row3.y.toFixed(1)}px, 0) scale(${row3.scale.toFixed(3)})`,
              }}
            >
              <h3 className="pew-row-title">Principal Sponsors &middot; Ninong &amp; Ninang</h3>
              <div className="pew-pair">
                <div className="pew-seat pew-left">
                  <ul className="pew-list">{leftSponsors.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
                <div className="pew-aisle-gap" aria-hidden />
                <div className="pew-seat pew-right">
                  <ul className="pew-list">{rightSponsors.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
              </div>
            </div>
          </div>

          <div className="drone-layer drone-pew-layer" style={{ pointerEvents: row4.active ? "auto" : "none" }}>
            <div
              className="aisle-pew-layer"
              style={{
                opacity: row4.opacity,
                transform: `translate3d(0, ${row4.y.toFixed(1)}px, 0) scale(${row4.scale.toFixed(3)})`,
              }}
            >
              <h3 className="pew-row-title">Secondary Sponsors</h3>
              <div className="pew-pair">
                <div className="pew-seat pew-left"><Roles roles={SECONDARY_SPONSORS.slice(0, 2)} /></div>
                <div className="pew-aisle-gap" aria-hidden />
                <div className="pew-seat pew-right"><Roles roles={SECONDARY_SPONSORS.slice(2)} /></div>
              </div>
            </div>
          </div>

          {/* Layer 6: Full-Screen Altar with Priest, Bride & Groom */}
          <div
            className="scene-full-layer"
            aria-hidden={altarOpacity < 0.05}
            style={{
              opacity: altarOpacity,
              transform: `scale(${altarScale.toFixed(3)})`,
            }}
          >
            <Image
              className="scene-full-img"
              src="/images/altar-ceremony.png"
              alt="The bride and groom standing before the priest at the sunlit retablo altar"
              width={1152}
              height={864}
            />
            <div className="scene-bottom-caption">
              <p className="pew-kicker">At the Altar</p>
              <h3>Rinel &amp; Angela Kate</h3>
              <p className="ai-disclaimer">
                Note: AI-generated artistic illustration — not the real Rinel &amp; Angela Kate.
              </p>
            </div>
          </div>

          {/* Layer 7: Groom Kisses the Bride + Our Story in Front */}
          <div
            className="scene-full-layer"
            aria-hidden={kissOpacity < 0.05}
            style={{
              opacity: kissOpacity,
              transform: `scale(${kissScale.toFixed(3)})`,
            }}
          >
            <Image
              className="scene-full-img scene-soft"
              src="/images/altar-kiss.jpg"
              alt="The groom kissing the bride at the sunlit altar"
              width={1344}
              height={756}
            />
          </div>

          <div
            className="drone-layer drone-story-overlay"
            aria-hidden={storyOpacity < 0.05}
            style={{
              opacity: storyOpacity,
              transform: `translate3d(0, ${storyY.toFixed(1)}px, 0)`,
              pointerEvents: storyOpacity > 0.2 ? "auto" : "none",
            }}
          >
            <div className="story-overlay-card">
              <p className="story-kicker">Our Story</p>
              <h2>The Beginning of Forever</h2>
              <span className="story-rule" aria-hidden />
              <p className="story-lead">
                &ldquo;Some beginnings are beautiful, but the ones that lead to forever are truly special.&rdquo;
              </p>
              <p>
                With grateful hearts and surrounded by the love of our family and friends, we invite you to
                celebrate the beginning of our new chapter together.
              </p>
              <p>
                As we exchange our vows and promise a lifetime of love and commitment, your presence will make
                this day even more meaningful.
              </p>
              <p className="story-sign">Rinel &amp; Angela Kate</p>
              <p className="ai-disclaimer">
                Note: Background illustration is AI-generated — not the real Rinel &amp; Angela Kate.
              </p>
            </div>
          </div>

          {/* Layer 8: Outside Church Celebration */}
          <div
            className="scene-full-layer"
            aria-hidden={celebOpacity < 0.05}
            style={{
              opacity: celebOpacity,
              transform: `scale(${celebScale.toFixed(3)})`,
            }}
          >
            <Image
              className="scene-full-img"
              src="/images/church-celebration.jpg"
              alt="The newlywed couple celebrating outside Our Lady of Fatima Parish"
              width={1344}
              height={756}
            />
            <div className="scene-bottom-caption">
              <p className="pew-kicker">Just Married</p>
              <h3>Rinel &amp; Angela Kate</h3>
              <p className="ai-disclaimer">
                Note: AI-generated artistic illustration — not the real Rinel &amp; Angela Kate.
              </p>
            </div>
          </div>

          {/* Layer 9: Transition to Reception Venue */}
          <div
            className="scene-full-layer scene-reception"
            aria-hidden={recepIn < 0.05}
            style={{
              opacity: recepIn,
              transform: `scale(${recepScale.toFixed(3)})`,
              pointerEvents: recepIn > 0.25 ? "auto" : "none",
            }}
          >
            <Image
              className="scene-full-img scene-soft"
              src="/images/reception-venue.jpg"
              alt="Watercolor illustration of Diocesan Pastoral Center reception venue"
              width={1344}
              height={756}
            />
            <div className="ceremony-foreground reception-foreground">
              <h2>Reception Venue</h2>
              <p className="venue-name">{RECEPTION.name}</p>
              <p className="venue-place">{RECEPTION.place}</p>
              <a
                className="venue-map-btn"
                href={RECEPTION.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
