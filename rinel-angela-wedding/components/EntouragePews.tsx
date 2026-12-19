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

export default function EntouragePews() {
  const rootRef = useRef<HTMLElement>(null);
  const [aisleProgress, setAisleProgress] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-pew]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach((el) => io.observe(el));

    let raf = 0;
    const updateAisle = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = Math.max(1, root.offsetHeight - vh);
      setAisleProgress(clamp01(-r.top / total));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateAisle);
    };
    updateAisle();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const leftSponsors = PRINCIPAL_SPONSORS.filter((_, i) => i % 2 === 0);
  const rightSponsors = PRINCIPAL_SPONSORS.filter((_, i) => i % 2 === 1);

  // Camera walks down the aisle toward the retablo altar (centered ~50% 42%)
  const aisleScale = 1.04 + aisleProgress * 0.28;
  const aisleY = aisleProgress * -3.5;

  return (
    <section ref={rootRef} className="detail entourage-church" aria-label="Entourage">
      <div className="church-interior-sticky" aria-hidden>
        <div
          className="church-interior-frame"
          style={{
            transform: `translate3d(0, ${aisleY.toFixed(2)}%, 0) scale(${aisleScale.toFixed(3)})`,
          }}
        >
          <Image
            className="church-interior-img"
            src="/images/church-interior.png"
            alt=""
            width={864}
            height={1152}
          />
        </div>
      </div>

      <div className="entourage-aisle">
        <header className="pew-header" data-pew>
          <p className="pew-kicker">Inside Our Lady of Fatima Parish</p>
          <h2>Entourage</h2>
        </header>

        {/* Front Pews: Parents */}
        <div className="pew-row" data-pew>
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

        {/* Side Pews: Bride's & Groom's Entourage */}
        <div className="pew-row" data-pew>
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

        {/* Sponsor Pews: Principal Sponsors */}
        <div className="pew-row" data-pew>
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

        {/* Honor Pews: Secondary Sponsors */}
        <div className="pew-row" data-pew>
          <h3 className="pew-row-title">Secondary Sponsors</h3>
          <div className="pew-center-seat">
            <Roles roles={SECONDARY_SPONSORS} />
          </div>
        </div>
      </div>
    </section>
  );
}
