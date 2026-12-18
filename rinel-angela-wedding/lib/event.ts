// The wedding event, used by the calendar block and the .ics download.
// Times are Philippine time (UTC+8). The end time is a placeholder; change HOURS when the programme is set.
export const TITLE = "Rinel & Angela Kate's Wedding";
export const DETAILS = "Together with their families, invite you to celebrate the beginning of their forever.";
export const LOCATION = "Our Lady of Fatima Parish, Tugas, Balangasan, Pagadian City";
export const TZ = "Asia/Manila";
export const HOURS = 3;

export const START_LOCAL = "20270123T090000";
export const END_LOCAL = `20270123T${String(9 + HOURS).padStart(2, "0")}0000`;
export const START_UTC = "20270123T010000Z"; // 09:00 +08:00
export const END_UTC = `20270123T${String(1 + HOURS).padStart(2, "0")}0000Z`;

const enc = encodeURIComponent;

export const googleUrl =
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${enc(TITLE)}` +
  `&dates=${START_LOCAL}/${END_LOCAL}&ctz=${enc(TZ)}&details=${enc(DETAILS)}&location=${enc(LOCATION)}`;

export const outlookUrl =
  `https://outlook.live.com/calendar/0/deeplink/compose?path=${enc("/calendar/action/compose")}&rru=addevent` +
  `&subject=${enc(TITLE)}&startdt=${enc("2027-01-23T09:00:00+08:00")}` +
  `&enddt=${enc(`2027-01-23T${String(9 + HOURS).padStart(2, "0")}:00:00+08:00`)}&body=${enc(DETAILS)}&location=${enc(LOCATION)}`;

export function buildIcs() {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Rinel and Angela Kate//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:rinel-angela-wedding-20270123@wedding-invitations",
    "DTSTAMP:20261214T000000Z",
    `DTSTART:${START_UTC}`,
    `DTEND:${END_UTC}`,
    `SUMMARY:${TITLE}`,
    `DESCRIPTION:${DETAILS.replace(/,/g, "\\,")}`,
    `LOCATION:${LOCATION.replace(/,/g, "\\,")}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
