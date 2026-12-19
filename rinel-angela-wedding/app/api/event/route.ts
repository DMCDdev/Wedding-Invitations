import { buildIcs } from "@/lib/event";

export function GET() {
  return new Response(buildIcs(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="rinel-angela-wedding.ics"',
    },
  });
}
