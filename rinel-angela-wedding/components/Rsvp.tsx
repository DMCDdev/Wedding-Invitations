"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ModalState = "closed" | "sending" | "success" | "error";

export function RsvpContent({
  onRsvpSuccess,
  onClose,
  compact = false,
}: {
  onRsvpSuccess?: (counts: { attending: number; declined: number }) => void;
  onClose?: () => void;
  compact?: boolean;
}) {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [modal, setModal] = useState<ModalState>("closed");
  const [submittedName, setSubmittedName] = useState("");
  const [submittedAttending, setSubmittedAttending] = useState<"yes" | "no">("yes");
  const [error, setError] = useState("");

  useEffect(() => {
    if (modal === "closed" || modal === "sending") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeStatusModal();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modal]);

  function closeStatusModal() {
    if (modal === "sending") return;
    const wasSuccess = modal === "success";
    if (wasSuccess) {
      setName("");
      setContact("");
      setMessage("");
    }
    setModal("closed");
    if (wasSuccess && onClose) onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || modal === "sending") return;
    setSubmittedName(name.trim());
    setSubmittedAttending(attending);
    setError("");
    setModal("sending");

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, attending, contact, message }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        attending?: number;
        declined?: number;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setModal("error");
      } else {
        if (typeof data.attending === "number" && typeof data.declined === "number") {
          onRsvpSuccess?.({ attending: data.attending, declined: data.declined });
        }
        setModal("success");
      }
    } catch {
      setError("Network error. Please try again or message us on Facebook.");
      setModal("error");
    }
  }

  return (
    <>
      <div className="rsvp-inner">
        <p className="rsvp-kicker">Kindly Respond</p>
        <h2>RSVP</h2>
        <span className="story-rule" aria-hidden />

        <p className="rsvp-deadline">
          Kindly RSVP on or before <strong>December 30, 2026</strong>.
        </p>

        {!compact && (
          <p className="rsvp-note">
            This will be our final deadline for confirming attendance, as we need to submit the official
            guest count to our caterer and venue, <strong>DPC Pagadian City</strong>, before our
            January 2027 wedding. We sincerely appreciate your prompt response and can&rsquo;t wait to
            celebrate this special day with you!
          </p>
        )}

        <div className="rsvp-policy">
          <p>
            As this is an intimate wedding celebration, we&rsquo;ve strictly reserved seats for you.
            We hope for your kind understanding by not bringing plus ones to our event.
          </p>
        </div>

        <form className="rsvp-form" onSubmit={handleSubmit}>
          <div className="rsvp-field">
            <label htmlFor={compact ? "rsvp-modal-name" : "rsvp-name"}>Full Name</label>
            <input
              id={compact ? "rsvp-modal-name" : "rsvp-name"}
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
            <label htmlFor={compact ? "rsvp-modal-contact" : "rsvp-contact"}>Contact Number</label>
            <input
              id={compact ? "rsvp-modal-contact" : "rsvp-contact"}
              type="tel"
              placeholder="e.g. 09XX XXX XXXX"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
          </div>

          <div className="rsvp-field">
            <label htmlFor={compact ? "rsvp-modal-message" : "rsvp-message"}>
              Message or Wishes for the Couple
            </label>
            <textarea
              id={compact ? "rsvp-modal-message" : "rsvp-message"}
              rows={3}
              placeholder="Leave a short note for Rinel & Angela Kate..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className="rsvp-submit-btn" disabled={modal === "sending"}>
            Send RSVP
          </button>
        </form>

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

      {modal !== "closed" && (
        <div
          className="rsvp-modal-backdrop rsvp-status-backdrop"
          role="dialog"
          aria-modal="true"
          aria-live="polite"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeStatusModal();
          }}
        >
          <div className="rsvp-modal-card">
            {modal === "sending" && (
              <>
                <span className="rsvp-spinner" aria-hidden />
                <p className="rsvp-kicker">Sending RSVP</p>
                <p>Please wait a moment while we record your response...</p>
              </>
            )}

            {modal === "success" && (
              <>
                <p className="rsvp-kicker">Thank You, {submittedName}!</p>
                <h3>Response Recorded</h3>
                <span className="story-rule" aria-hidden />
                <p>
                  {submittedAttending === "yes"
                    ? "We have recorded your joyful response and cannot wait to celebrate with you."
                    : "We have recorded your response and will miss you on our special day."}
                </p>
                <button type="button" className="rsvp-submit-btn" onClick={closeStatusModal}>
                  Done
                </button>
              </>
            )}

            {modal === "error" && (
              <>
                <p className="rsvp-kicker">Oops</p>
                <h3>Could Not Send RSVP</h3>
                <p>{error}</p>
                <button type="button" className="rsvp-submit-btn" onClick={closeStatusModal}>
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function RsvpModal({
  open,
  onClose,
  onRsvpSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onRsvpSuccess?: (counts: { attending: number; declined: number }) => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="rsvp-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="RSVP Form"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="rsvp-card rsvp-dialog-card">
        <Image
          className="rsvp-botanical"
          src="/images/story-botanical.png"
          alt=""
          width={1344}
          height={756}
          aria-hidden
        />
        <button
          type="button"
          className="rsvp-dialog-close"
          aria-label="Close RSVP modal"
          onClick={onClose}
        >
          &times;
        </button>
        <RsvpContent onRsvpSuccess={onRsvpSuccess} onClose={onClose} />
      </div>
    </div>
  );
}

export default function Rsvp({
  onRsvpSuccess,
}: {
  onRsvpSuccess?: (counts: { attending: number; declined: number }) => void;
}) {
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
        <RsvpContent onRsvpSuccess={onRsvpSuccess} />
      </div>
    </section>
  );
}
