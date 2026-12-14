"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Calendar from "./Calendar";
import PaperCopy from "./PaperCopy";

const HOME = "r&a-invitation";
const LINKS = [
  { label: "Home", id: HOME },
  { label: "Our Story", id: "our-story" },
  { label: "Entourage", id: "entourage" },
  { label: "Details", id: "details" },
  { label: "Gifts", id: "gifts" },
  { label: "RSVP", id: "rsvp" },
];

// 9:00 AM Philippine time (UTC+8)
const TARGET = new Date("2027-01-23T09:00:00+08:00").getTime();
const pad = (n: number) => String(n).padStart(2, "0");

function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) return <div className="countdown" aria-hidden />;
  const diff = Math.max(0, TARGET - now);
  if (diff === 0) return <p className="countdown-done">Today is the day.</p>;

  const s = Math.floor(diff / 1000);
  const units = [
    { label: "days", value: String(Math.floor(s / 86400)) },
    { label: "hours", value: pad(Math.floor((s % 86400) / 3600)) },
    { label: "minutes", value: pad(Math.floor((s % 3600) / 60)) },
    { label: "seconds", value: pad(s % 60) },
  ];

  return (
    <div className="countdown" role="timer" aria-label="Countdown to January 23, 2027 at 9:00 AM">
      {units.map((u) => (
        <div key={u.label} className="unit">
          <span className="num">{u.value}</span>
          <span className="lbl">{u.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Site() {
  return (
    <>
      <div className="site-bg" aria-hidden>
        <Image className="site-bg-img" src="/images/entrance-bg.webp" alt="" fill sizes="100vw" />
      </div>

      <header className="topbar">
        <nav aria-label="Main">
          <ul>
            {LINKS.map((l) => (
              <li key={l.id}>
                <a href={"#" + l.id}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="paper-page">
        <section id={HOME} className="hero">
          <div className="hero-col">
            <div className="hero-pad">
              <PaperCopy asH1 slot={<Countdown />} />
            </div>
          </div>
        </section>

        <Calendar />

        {LINKS.slice(1).map((l) =>
          l.id === "our-story" ? (
            <section key={l.id} id={l.id} className="block story" aria-label="Our Story">
              <h2>The Beginning of Forever</h2>
              <p className="story-lead">
                Some beginnings are beautiful, but the ones that lead to forever are truly special.
              </p>
              <p>
                With grateful hearts and surrounded by the love of our family and friends, we invite you to
                celebrate the beginning of our new chapter together.
              </p>
              <p>
                As we exchange our vows and promise a lifetime of love and commitment, your presence will make
                this day even more meaningful.
              </p>
            </section>
          ) : (
            <section key={l.id} id={l.id} className="block">
              <h2>{l.label}</h2>
              <p>More content coming soon.</p>
            </section>
          ),
        )}
      </main>
    </>
  );
}
