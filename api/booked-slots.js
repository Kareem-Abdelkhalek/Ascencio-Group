const { google } = require("googleapis");

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).end();

  const { date } = req.query;

  if (!date) return res.status(400).json({ error: "Date required" });

  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );

  oauth2Client.setCredentials({
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
  });

  try {
    const calendar = google.calendar({ version: "v3", auth: oauth2Client });

    const startOfDay = new Date(date + "T00:00:00");
    const endOfDay = new Date(date + "T23:59:59");

    const response = await calendar.events.list({
      calendarId: "primary",
      timeMin: startOfDay.toISOString(),
      timeMax: endOfDay.toISOString(),
      singleEvents: true,
      orderBy: "startTime",
    });

    const bookedSlots = response.data.items.flatMap((event) => {
      const start = new Date(event.start.dateTime);
      const end = new Date(event.end.dateTime);
      const blocked = [];
      let current = start;
      while (current < end) {
        blocked.push(
          `${current.getHours().toString().padStart(2, "0")}:${current
            .getMinutes()
            .toString()
            .padStart(2, "0")}`,
        );
        current = new Date(current.getTime() + 30 * 60 * 1000);
      }
      return blocked;
    });

    res.status(200).json({ bookedSlots });
  } catch (err) {
    console.error("Error fetching slots:", err);
    res.status(500).json({ error: "Failed to fetch booked slots" });
  }
}
