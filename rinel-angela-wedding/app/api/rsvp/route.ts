export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      attending?: string;
      contact?: string;
      message?: string;
    };

    const name = body.name?.trim();
    const attending = body.attending === "no" ? "Regretfully Declines" : "Joyfully Accepts";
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

    // Optional Telegram notification (activates automatically once env vars are set)
    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChatId = process.env.TELEGRAM_CHAT_ID;
    if (tgToken && tgChatId) {
      const text =
        `💌 New Wedding RSVP\n` +
        `Name: ${name}\n` +
        `Status: ${attending}\n` +
        (contact ? `Contact: ${contact}\n` : "") +
        (message ? `Message: ${message}\n` : "") +
        `Time: ${timestamp}`;

      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChatId, text }),
      }).catch(() => {});
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}
