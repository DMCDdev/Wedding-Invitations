import { buildIcs } from "@/lib/event";

export function GET() {
  return new Response(buildIcs(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="rinel-angela-wedding.ics"',
    },
  });
}
