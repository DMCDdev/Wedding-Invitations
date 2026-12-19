"use client";

import Image from "next/image";
import { googleUrl } from "@/lib/event";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const EVENT_DAY = 23;
const FIRST = new Date(Date.UTC(2027, 0, 1)).getUTCDay(); // weekday of Jan 1, 2027
const DAYS = 31;

const cells: (number | null)[] = [
  ...Array<null>(FIRST).fill(null),
  ...Array.from({ length: DAYS }, (_, i) => i + 1),
];
while (cells.length % 7) cells.push(null);
const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));

function handleAddToCalendar() {
  const ua = navigator.userAgent || "";
  const isApple = /iPad|iPhone|iPod|Macintosh/.test(ua) && !/Chrome|CriOS|Android/.test(ua);
  if (isApple) {
    window.location.href = "/api/event";
  } else {
    window.open(googleUrl, "_blank", "noopener,noreferrer");
  }
}

export default function Calendar() {
  return (
    <section id="calendar" className="calendar calendar-themed" aria-label="Save the date">
      <div className="cal-card">
        <Image
          className="cal-botanical"
          src="/images/story-botanical.png"
          alt=""
          width={1344}
          height={756}
          aria-hidden
        />

        <div className="cal-inner">
          <Image
            className="cal-crest"
            src="/images/crest.png"
            alt=""
            width={661}
            height={621}
            aria-hidden
          />
          <p className="cal-kicker">Save the Date</p>
          <h2 className="cal-month">January 2027</h2>

          <table className="cal">
            <thead>
              <tr>
                {WEEKDAYS.map((d, i) => (
                  <th key={i} scope="col">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((w, i) => (
                <tr key={i}>
                  {w.map((d, j) => (
                    <td key={j}>
                      {d === EVENT_DAY ? (
                        <span className="mark" aria-label="January 23, the wedding day">
                          <svg className="mark-ring" viewBox="0 0 44 44" fill="none" aria-hidden>
                            <path
                              d="M24 6 C 35 6, 40 14, 39 24 C 38 34, 29 40, 19 39 C 9 38, 4 30, 5 20 C 6 10, 16 5, 29 8"
                              stroke="#9f5830"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span className="mark-num">{d}</span>
                        </span>
                      ) : (
                        d
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <p className="cal-when">Saturday, January 23, 2027 &middot; 9:00 AM</p>

          <div className="cal-add">
            <button type="button" className="cal-btn" onClick={handleAddToCalendar}>
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
