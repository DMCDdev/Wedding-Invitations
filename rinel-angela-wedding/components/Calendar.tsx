import Image from "next/image";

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

          <p className="cal-when">Saturday, January 23, 2027 &middot; 9:00 AM</p>

          <div className="cal-add">
            <a className="cal-btn" href="/api/event">
              Add to Calendar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
