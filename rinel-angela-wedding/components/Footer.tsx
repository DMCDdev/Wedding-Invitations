"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (!privacyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPrivacyOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [privacyOpen]);

  return (
    <>
      <footer className="site-footer" aria-label="Site credits and privacy policy">
        <div className="footer-inner">
          <p className="footer-credit">
            Rinel &amp; Angela Kate &middot; 01.23.2027 &middot; Crafted by{" "}
            <a href="https://www.facebook.com/DMCDdev" target="_blank" rel="noopener noreferrer">
              DMCDdev
            </a>
          </p>
          <span className="footer-sep" aria-hidden>&bull;</span>
          <button
            type="button"
            className="footer-privacy-btn"
            onClick={() => setPrivacyOpen(true)}
          >
            Privacy Policy
          </button>
        </div>
      </footer>

      {privacyOpen && (
        <div
          className="rsvp-modal-backdrop rsvp-status-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Policy"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPrivacyOpen(false);
          }}
        >
          <div className="rsvp-card rsvp-dialog-card privacy-dialog">
            <button
              type="button"
              className="rsvp-dialog-close"
              aria-label="Close Privacy Policy"
              onClick={() => setPrivacyOpen(false)}
            >
              &times;
            </button>

            <div className="privacy-inner">
              <p className="rsvp-kicker">Guest Data Notice</p>
              <h2>Privacy Policy</h2>
              <span className="story-rule" aria-hidden />

              <div className="privacy-body">
                <p>
                  <strong>What we collect:</strong> When you submit an RSVP, we only collect the
                  details you provide—your full name, attendance response, optional contact number,
                  and optional message for the couple.
                </p>
                <p>
                  <strong>How it is used:</strong> Your response is used strictly to manage guest
                  seating and confirm the official headcount with our ceremony and reception
                  coordinators (<strong>DPC Pagadian City</strong>).
                </p>
                <p>
                  <strong>How it is stored:</strong> Submissions are recorded privately in the
                  couple&rsquo;s wedding guest spreadsheet and sent to their private RSVP notification
                  group so they can acknowledge your response promptly. Your information is never sold
                  or shared for advertising or unrelated purposes.
                </p>
                <p>
                  <strong>Updates &amp; removal:</strong> If you wish to update or remove your RSVP
                  details at any time, please message Angela Kate P. Dabal or Rinel C. Leyson
                  directly via Facebook.
                </p>
              </div>

              <button
                type="button"
                className="rsvp-submit-btn"
                onClick={() => setPrivacyOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
