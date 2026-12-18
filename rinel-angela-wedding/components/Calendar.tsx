"use client";

import { useEffect, useRef, useState } from "react";
import { googleUrl, outlookUrl } from "@/lib/event";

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

export default function Calendar() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section id="calendar" className="calendar" aria-label="Save the date">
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
                    <span className="mark" aria-label="January 23, the wedding day">{d}</span>
                  ) : (
                    d
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <p className="cal-when">Saturday, January 23, 2027 @ 9:00 AM</p>

      <div className="cal-add" ref={ref}>
        <button
          type="button"
          className="cal-btn"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          Add to Calendar <span aria-hidden>▾</span>
        </button>
        {open && (
          <ul className="cal-menu" role="menu">
            <li role="none">
              <a role="menuitem" href={googleUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                Google Calendar
              </a>
            </li>
            <li role="none">
              <a role="menuitem" href={outlookUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                Outlook
              </a>
            </li>
            <li role="none">
              <a role="menuitem" href="/api/event" onClick={() => setOpen(false)}>
                Apple Calendar / other (.ics)
              </a>
            </li>
          </ul>
        )}
      </div>
    </section>
  );
}
