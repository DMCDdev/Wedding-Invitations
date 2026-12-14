"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Site from "./Site";

type Stage = "closed" | "band-off" | "open" | "expanding" | "expanded";
type Insets = { top: number; left: number; right: number; bottom: number };

const STATUS: Record<Stage, string> = {
  closed: "Invitation sealed. Press the band to open it.",
  "band-off": "Band removed.",
  open: "Invitation opened.",
  expanding: "Opening the invitation.",
  expanded: "",
};

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Front() {
  return (
    <>
      <div className="cover-top">
        <Image className="crest" src="/images/crest.png" alt="" width={374} height={312} priority />
        <p className="names">
          <span>Rinel</span>
          <span className="amp">&amp;</span>
          <span>Angela Kate</span>
        </p>
        <p className="date">01.23.2027</p>
      </div>
      <p className="hint">Click the band to slide open</p>
    </>
  );
}

export default function Entrance() {
  const [stage, setStage] = useState<Stage>("closed");
  const [insets, setInsets] = useState<Insets | null>(null);
  const [grow, setGrow] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);

  // band slides off, then the doors open
  useEffect(() => {
    if (stage !== "band-off") return;
    const t = setTimeout(() => setStage("open"), reduced() ? 0 : 700);
    return () => clearTimeout(t);
  }, [stage]);

  // the paper grows to fill the screen, then the page takes over
  useEffect(() => {
    if (stage !== "expanding") return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setGrow(true));
    });
    const t = setTimeout(() => {
      setStage("expanded");
      window.scrollTo(0, 0);
    }, reduced() ? 0 : 1100);
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
      clearTimeout(t);
    };
  }, [stage]);

  // once the doors are open, the paper expands by itself
  useEffect(() => {
    if (stage !== "open") return;
    const t = setTimeout(expand, reduced() ? 0 : 1700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  // no scrolling until the invitation is expanded
  useEffect(() => {
    document.documentElement.classList.toggle("locked", stage !== "expanded");
    return () => document.documentElement.classList.remove("locked");
  }, [stage]);

  function expand() {
    const el = innerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setInsets({
      top: r.top,
      left: r.left,
      right: document.documentElement.clientWidth - r.right,
      bottom: window.innerHeight - r.bottom,
    });
    setStage("expanding");
  }

  if (stage === "expanded") return <Site />;

  const opened = stage === "open" || stage === "expanding";

  return (
    <section className="entrance" data-stage={stage} aria-label="Wedding invitation">
      <Image className="entrance-bg" src="/images/entrance-bg.webp" alt="" fill priority sizes="100vw" />

      <div className="card" data-stage={stage} data-open={opened}>
        <div className="base" />

        <div className="inner" ref={innerRef} aria-hidden={stage !== "open"}>
          <div className="paper-copy">
            <Image className="inner-crest" src="/images/crest.png" alt="" width={374} height={312} />
            <p className="inner-names">Rinel &amp; Angela Kate</p>
            <p className="inner-text">
              Together with their families, invite you to celebrate the beginning of their forever.
            </p>
            <p className="inner-save">SAVE THE DATE</p>
            <p className="inner-date">January 23, 2027 @ 9:00 AM</p>
          </div>
        </div>

        <div className="doors">
          <div className="door door-l">
            <div className="front"><div className="sheet"><Front /></div></div>
            <div className="back" />
          </div>
          <div className="door door-r">
            <div className="front"><div className="sheet"><Front /></div></div>
            <div className="back" />
          </div>
        </div>

        <button
          type="button"
          className="band"
          aria-label="Open the invitation"
          tabIndex={stage === "closed" ? 0 : -1}
          onClick={() => stage === "closed" && setStage("band-off")}
        >
          <Image className="seal" src="/images/wax-seal.png" alt="" width={480} height={480} />
        </button>
      </div>

      {stage === "expanding" && insets && (
        <div
          className="sheet-grow"
          aria-hidden
          style={grow ? { top: 0, left: 0, right: 0, bottom: 0 } : insets}
        />
      )}

      <p className="sr-only" role="status" aria-live="polite">{STATUS[stage]}</p>
    </section>
  );
}
