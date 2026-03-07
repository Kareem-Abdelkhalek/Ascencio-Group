const { google } = require("googleapis");
const nodemailer = require("nodemailer");

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).end();

  const {
    name,
    email,
    phone,
    service,
    date,
    time,
    message,
    duration,
    clinicName,
    website,
  } = req.body;

  if (!name || !email || !service || !date || !time) {
    return res.status(400).json({ error: "Missing required fields" });
  }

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

    const [year, month, day] = date.split("-").map(Number);
    const [hour, minute] = time.split(":").map(Number);
    const startDateTime = new Date(year, month - 1, day, hour, minute);
    const meetingDuration = duration || 60;
    const endDateTime = new Date(
      startDateTime.getTime() + meetingDuration * 60 * 1000,
    );

    const event = {
      summary: `${service} - ${name}`,
      description: `Client: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nClinic: ${clinicName || "N/A"}\nWebsite: ${website || "N/A"}\nMessage: ${message || "N/A"}`,
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: "Europe/London",
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: "Europe/London",
      },
      attendees: [{ email }],
      reminders: {
        useDefault: false,
        overrides: [
          { method: "email", minutes: 1440 },
          { method: "popup", minutes: 30 },
        ],
      },
    };

    const calendarResponse = await calendar.events.insert({
      calendarId: "primary",
      resource: event,
      sendUpdates: "all",
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Booking Confirmed - ASCENCIO ${service}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #c9a84c;">Booking Confirmed!</h2>
          <p>Hi ${name},</p>
          <p>Your appointment has been confirmed. Here are your details:</p>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Service:</strong> ${service}</p>
            <p><strong>Clinic:</strong> ${clinicName || "N/A"}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Time:</strong> ${time}</p>
            <p><strong>Duration:</strong> ${meetingDuration} minutes</p>
          </div>
          <p>A calendar invite has been sent to your email.</p>
          <p>If you need to reschedule or cancel, please reply to this email.</p>
          <br/>
          <p>Thank you for choosing ASCENCIO!</p>
        </div>
      `,
    });

    res.status(200).json({
      success: true,
      message: "Booking confirmed!",
      eventLink: calendarResponse.data.htmlLink,
    });
  } catch (err) {
    console.error("Booking error:", err);
    res
      .status(500)
      .json({ error: "Failed to create booking. Please try again." });
  }
}
