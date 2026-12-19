export const dynamic = "force-dynamic";

type SheetCounts = { attending?: number; declined?: number; ok?: boolean };

export async function GET() {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    return Response.json({ attending: 0, declined: 0 });
  }

  try {
    const res = await fetch(webhookUrl, { method: "GET", cache: "no-store", redirect: "follow" });
    if (!res.ok) return Response.json({ attending: 0, declined: 0 });
    const data = (await res.json()) as SheetCounts;
    return Response.json({
      attending: typeof data.attending === "number" ? data.attending : 0,
      declined: typeof data.declined === "number" ? data.declined : 0,
    });
  } catch {
    return Response.json({ attending: 0, declined: 0 });
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      attending?: string;
      contact?: string;
      message?: string;
    };

    const name = body.name?.trim();
    const isYes = body.attending !== "no";
    const attending = isYes ? "Joyfully Accepts" : "Regretfully Declines";
    const contact = body.contact?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name) {
      return Response.json({ error: "Please enter your full name." }, { status: 400 });
    }

    const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
    if (!webhookUrl) {
      return Response.json(
        { error: "GOOGLE_SHEET_WEBHOOK_URL is not configured yet." },
        { status: 503 }
      );
    }

    const timestamp = new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila" });

    const sheetRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ timestamp, name, attending, contact, message }),
      redirect: "follow",
    });

    if (!sheetRes.ok) {
      return Response.json(
        { error: "Could not save your RSVP to Google Sheets. Please try again." },
        { status: 502 }
      );
    }

    let attendingCount = isYes ? 1 : 0;
    let declinedCount = isYes ? 0 : 1;
    try {
      const sheetData = (await sheetRes.json()) as SheetCounts;
      if (typeof sheetData.attending === "number") attendingCount = sheetData.attending;
      if (typeof sheetData.declined === "number") declinedCount = sheetData.declined;
    } catch {
      // Older Apps Script without counts
    }

    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChatId = process.env.TELEGRAM_CHAT_ID;
    if (tgToken && tgChatId) {
      const text =
        `🔔 New RSVP Received!\n\n` +
        `👤 Name: ${name}\n` +
        `🗓 Attending: ${isYes ? "✅ Yes" : "❌ No"}\n` +
        `👥 Guests: ${isYes ? 1 : 0}\n` +
        `💬 Message: ${message || "—"}\n\n` +
        `📊 --- Live Totals ---\n` +
        `✅ Attending: ${attendingCount} (Total Guests: ${attendingCount})\n` +
        `❌ Declined: ${declinedCount}`;

      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChatId, text }),
      }).catch(() => {});
    }

    return Response.json({ ok: true, attending: attendingCount, declined: declinedCount });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}
