"use client";

import { useEffect, useRef, useState } from "react";
import Calendar from "./Calendar";
import Details from "./Details";
import Footer from "./Footer";
import Gifts from "./Gifts";
import PaperCopy from "./PaperCopy";
import Rsvp, { RsvpModal } from "./Rsvp";

const HOME = "r&a-invitation";
const LINKS = [
  { label: "Home", id: HOME },
  { label: "Calendar", id: "calendar" },
  { label: "Details", id: "details" },
  { label: "Our Story", id: "our-story" },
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

function RsvpBanner({
  count,
  onOpenRsvp,
  onDismiss,
  sticky = false,
}: {
  count: number;
  onOpenRsvp: () => void;
  onDismiss: () => void;
  sticky?: boolean;
}) {
  return (
    <div className={sticky ? "rsvp-banner sticky-rsvp-banner" : "rsvp-banner hero-rsvp-banner"}>
      <button type="button" className="rsvp-banner-link rsvp-banner-btn" onClick={onOpenRsvp}>
        <span className="rsvp-banner-count">{count} GUESTS RESPONDED</span>
        <span className="rsvp-banner-sep" aria-hidden>|</span>
        <span className="rsvp-banner-cta">CLICK RSVP TO RESPOND NOW!</span>
      </button>
      <button
        type="button"
        className="rsvp-banner-close"
        aria-label="Dismiss RSVP banner"
        onClick={onDismiss}
      >
        &times;
      </button>
    </div>
  );
}

export default function Site() {
  const [attendingCount, setAttendingCount] = useState<number>(0);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [rsvpModalOpen, setRsvpModalOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const wasPastHeroRef = useRef(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    fetch("/api/rsvp", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { attending?: number }) => {
        if (typeof d.attending === "number") setAttendingCount(d.attending);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const isPast = !entry.isIntersecting;
        setPastHero(isPast);
        if (wasPastHeroRef.current && !isPast) {
          // User returned back to the Home section -> bring the banner back
          setBannerOpen(true);
        }
        wasPastHeroRef.current = isPast;
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const showSticky = bannerOpen && pastHero;
    document.documentElement.classList.toggle("has-rsvp-banner", showSticky);
    return () => document.documentElement.classList.remove("has-rsvp-banner");
  }, [bannerOpen, pastHero]);

  return (
    <>
      <div className="site-bg" aria-hidden>
        <div className="site-bg-img" />
      </div>

      <header className="topbar">
        <nav aria-label="Main">
          <ul>
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={"#" + l.id}
                  onClick={() => {
                    if (l.id === HOME) setBannerOpen(true);
                  }}
                >
                  {l.label}
                  {l.id === "rsvp" && (
                    <span className="nav-rsvp-badge" aria-label={`${attendingCount} attending`}>
                      {attendingCount}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {bannerOpen && pastHero && (
        <RsvpBanner
          count={attendingCount}
          onOpenRsvp={() => setRsvpModalOpen(true)}
          onDismiss={() => setBannerOpen(false)}
          sticky
        />
      )}

      <main className="paper-page">
        <section ref={heroRef} id={HOME} className="hero">
          <div className="hero-col">
            <div className="hero-pad">
              <PaperCopy asH1 slot={<Countdown />} />
            </div>
          </div>
          {bannerOpen && (
            <RsvpBanner
              count={attendingCount}
              onOpenRsvp={() => setRsvpModalOpen(true)}
              onDismiss={() => setBannerOpen(false)}
            />
          )}
        </section>

        <Calendar />

        <Details />

        <Gifts />

        <Rsvp onRsvpSuccess={(c) => setAttendingCount(c.attending)} />

        <Footer />
      </main>

      <RsvpModal
        open={rsvpModalOpen}
        onClose={() => setRsvpModalOpen(false)}
        onRsvpSuccess={(c) => setAttendingCount(c.attending)}
      />
    </>
  );
}
