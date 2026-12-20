"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import PaperCopy from "./PaperCopy";
import Site from "./Site";

type Stage = "closed" | "band-off" | "open" | "expanding" | "expanded";
type Zoom = { k: number; dx: number; dy: number };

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
        <Image className="crest" src="/images/crest.png" alt="" width={661} height={621} priority />
        <p className="names">
          <span>Rinel</span>
          <span className="amp">&amp;</span>
          <span>Angela Kate</span>
        </p>
        <p className="date">01.23.2027</p>
      </div>
      <p className="hint">
        <span className="hint-desktop">Click the band to slide open</span>
        <span className="hint-mobile">Tap invitation to open</span>
      </p>
    </>
  );
}

export default function Entrance() {
  const [stage, setStage] = useState<Stage>("closed");
  const [zoom, setZoom] = useState<Zoom | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [siteOn, setSiteOn] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);

  // band slides off, then the doors open
  useEffect(() => {
    if (stage !== "band-off") return;
    const t = setTimeout(() => setStage("open"), reduced() ? 0 : 700);
    return () => clearTimeout(t);
  }, [stage]);

  // camera zooms into the paper, the page fades in underneath, then takes over
  useEffect(() => {
    if (stage !== "expanding") return;
    const quick = reduced();
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setZoomed(true));
    });
    const t1 = setTimeout(() => setSiteOn(true), quick ? 0 : 1300);
    const t2 = setTimeout(() => {
      setStage("expanded");
      window.scrollTo(0, 0);
    }, quick ? 0 : 2200);
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
      clearTimeout(t1);
      clearTimeout(t2);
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
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    setZoom({
      k: Math.min(vw / r.width, vh / r.height),
      dx: vw / 2 - (r.left + r.width / 2),
      dy: vh / 2 - (r.top + r.height / 2),
    });
    setStage("expanding");
  }

  const opened = stage === "open" || stage === "expanding";

  const showEntrance = stage !== "expanded";
  const showSite = stage === "expanding" || stage === "expanded";

  return (
    <>
    {showEntrance && (
    <section className="entrance" data-stage={stage} aria-label="Wedding invitation">
      <div className="entrance-bg" aria-hidden />

      <div
        className="zoomer"
        style={zoomed && zoom ? { transform: `scale(${zoom.k}) translate(${zoom.dx}px, ${zoom.dy}px)` } : undefined}
      >
      <div className="card" data-stage={stage} data-open={opened}>
        <div className="base" />

        <div className="inner" ref={innerRef} aria-hidden={stage !== "open"}>
          <PaperCopy />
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

        {stage === "closed" && (
          <button
            type="button"
            className="card-open-hit"
            aria-label="Open the invitation"
            onClick={() => setStage("band-off")}
          />
        )}
      </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">{STATUS[stage]}</p>
    </section>
    )}

    {showSite && (
      <div className={stage === "expanded" ? "site-live" : siteOn ? "site-fade on" : "site-fade"}>
        <Site />
      </div>
    )}
    </>
  );
}
