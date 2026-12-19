"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function OurStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.classList.add("in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.16 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="block story story-themed"
      aria-label="Our Story"
    >
      <div className="story-glow" aria-hidden />

      <div className="story-card">
        <Image
          className="story-botanical"
          src="/images/story-botanical.png"
          alt=""
          width={1344}
          height={756}
          aria-hidden
        />

        <div className="story-inner">
          <Image
            className="story-crest"
            src="/images/crest.png"
            alt=""
            width={661}
            height={621}
            aria-hidden
          />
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
        </div>
      </div>
    </section>
  );
}
