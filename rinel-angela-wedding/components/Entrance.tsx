"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Stage = "closed" | "band-off" | "open";

const STATUS: Record<Stage, string> = {
  closed: "Invitation sealed. Press the band to open it.",
  "band-off": "Band removed.",
  open: "Invitation opened.",
};

function Front() {
  return (
    <>
      <Image className="crest" src="/images/crest.png" alt="" width={374} height={312} priority />
      <p className="names">
        <span>Rinel</span>
        <span className="amp">&amp;</span>
        <span>Angela Kate</span>
      </p>
      <p className="date">01.23.2027</p>
      <p className="hint">Click the band to slide open</p>
    </>
  );
}

export default function Entrance() {
  const [stage, setStage] = useState<Stage>("closed");

  useEffect(() => {
    if (stage !== "band-off") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setStage("open"), reduce ? 0 : 700);
    return () => clearTimeout(t);
  }, [stage]);

  return (
    <section className="entrance" aria-label="Wedding invitation">
      <Image
        className="entrance-bg"
        src="/images/entrance-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
      />

      <div className="card" data-stage={stage}>
        <div className="base" />

        <div className="inner" aria-hidden={stage !== "open"}>
          <Image className="inner-crest" src="/images/crest.png" alt="" width={374} height={312} />
          <p className="inner-names">Rinel &amp; Angela Kate</p>
          <p className="inner-date">01.23.2027</p>
          <a className="enter" href={"#r&a-invitation"} tabIndex={stage === "open" ? 0 : -1}>
            View invitation
          </a>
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

      <p className="sr-only" role="status" aria-live="polite">{STATUS[stage]}</p>
    </section>
  );
}
