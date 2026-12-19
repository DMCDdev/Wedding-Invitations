"use client";

import Image from "next/image";
import { useState } from "react";

export default function Rsvp() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || submitting) return;
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, attending, contact, message }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again or message us on Facebook.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="rsvp" className="block rsvp-themed" aria-label="RSVP">
      <div className="rsvp-card">
        <Image
          className="rsvp-botanical"
          src="/images/story-botanical.png"
          alt=""
          width={1344}
          height={756}
          aria-hidden
        />

        <div className="rsvp-inner">
          <p className="rsvp-kicker">Kindly Respond</p>
          <h2>RSVP</h2>
          <span className="story-rule" aria-hidden />

          <p className="rsvp-deadline">
            Kindly RSVP on or before <strong>December 30, 2026</strong>.
          </p>
          <p className="rsvp-note">
            This will be our final deadline for confirming attendance, as we need to submit the official
            guest count to our caterer and venue, <strong>DPC Pagadian City</strong>, before our
            January 2027 wedding. We sincerely appreciate your prompt response and can&rsquo;t wait to
            celebrate this special day with you!
          </p>

          <div className="rsvp-policy">
            <p>
              As this is an intimate wedding celebration, we&rsquo;ve strictly reserved seats for you.
              We hope for your kind understanding by not bringing plus ones to our event.
            </p>
          </div>

          {submitted ? (
            <div className="rsvp-success" role="status" aria-live="polite">
              <p className="rsvp-kicker">Thank You, {name}!</p>
              <p>
                {attending === "yes"
                  ? "We have noted your joyful response and cannot wait to celebrate with you."
                  : "We have noted your response and will miss you on our special day."}
              </p>
              <p className="rsvp-sync-note">
                Your response has been recorded. Thank you!
              </p>
              <button
                type="button"
                className="rsvp-reset-btn"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setContact("");
                  setMessage("");
                }}
              >
                Update Response
              </button>
            </div>
          ) : (
            <form className="rsvp-form" onSubmit={handleSubmit}>
              <div className="rsvp-field">
                <label htmlFor="rsvp-name">Full Name</label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <fieldset className="rsvp-attendance">
                <legend>Will you be attending?</legend>
                <div className="rsvp-choices">
                  <button
                    type="button"
                    className={attending === "yes" ? "rsvp-choice active" : "rsvp-choice"}
                    aria-pressed={attending === "yes"}
                    onClick={() => setAttending("yes")}
                  >
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    className={attending === "no" ? "rsvp-choice active" : "rsvp-choice"}
                    aria-pressed={attending === "no"}
                    onClick={() => setAttending("no")}
                  >
                    Regretfully Declines
                  </button>
                </div>
              </fieldset>

              <div className="rsvp-field">
                <label htmlFor="rsvp-contact">Contact Number</label>
                <input
                  id="rsvp-contact"
                  type="tel"
                  placeholder="e.g. 09XX XXX XXXX"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>

              <div className="rsvp-field">
                <label htmlFor="rsvp-message">Message or Wishes for the Couple</label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  placeholder="Leave a short note for Rinel & Angela Kate..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error && (
                <p className="rsvp-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="rsvp-submit-btn" disabled={submitting}>
                {submitting ? "Sending..." : "Send RSVP"}
              </button>
            </form>
          )}

          <div className="rsvp-contacts">
            <p className="rsvp-contacts-label">Or confirm directly via Facebook</p>
            <div className="rsvp-fb-links">
              <a
                className="venue-map-btn"
                href="https://www.facebook.com/kate.dabal"
                target="_blank"
                rel="noopener noreferrer"
              >
                Angela Kate P. Dabal (Bride)
              </a>
              <a
                className="venue-map-btn"
                href="https://www.facebook.com/rinzkie.143/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Rinel C. Leyson (Groom)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
