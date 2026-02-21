const express = require("express");
const cors = require("cors");
const { google } = require("googleapis");
const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

const credentials = JSON.parse(fs.readFileSync("credentials.json"));
const { client_id, client_secret } = credentials.web;
const REDIRECT_URI = "http://localhost:5000/auth/callback";

const oauth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  REDIRECT_URI,
);

const TOKEN_PATH = "token.json";

if (fs.existsSync(TOKEN_PATH)) {
  const token = JSON.parse(fs.readFileSync(TOKEN_PATH));
  oauth2Client.setCredentials(token);
}

app.get("/auth/url", (req, res) => {
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: [
      "https://www.googleapis.com/auth/calendar",
      "https://www.googleapis.com/auth/calendar.events",
    ],
    prompt: "consent",
  });
  res.json({ url });
});

app.get("/auth/callback", async (req, res) => {
  const { code } = req.query;
  try {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);
    fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens));
    console.log("✅ Token saved successfully!");
    res.redirect("http://localhost:3000?auth=success");
  } catch (err) {
    console.error("Auth error:", err);
    res.redirect("http://localhost:3000?auth=error");
  }
});

app.get("/auth/status", (req, res) => {
  const isAuth = fs.existsSync(TOKEN_PATH);
  res.json({ authenticated: isAuth });
});

app.post("/api/book", async (req, res) => {
  const { name, email, phone, service, date, time, message, duration } =
    req.body;

  if (!name || !email || !service || !date || !time) {
    return res.status(400).json({ error: "Missing required fields" });
  }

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
      description: `Client: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nMessage: ${message || "N/A"}`,
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: "America/New_York",
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: "America/New_York",
      },
      attendees: [{ email }],
      reminders: {
        useDefault: false,
        overrides: [
          { method: "email", minutes: 24 * 60 },
          { method: "popup", minutes: 30 },
        ],
      },
    };

    const calendarResponse = await calendar.events.insert({
      calendarId: "primary",
      resource: event,
      sendUpdates: "all",
    });

    console.log("Event created:", calendarResponse.data.htmlLink);
    await sendConfirmationEmail({
      name,
      email,
      service,
      date,
      time,
      duration: meetingDuration,
    });

    res.json({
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
});

app.get("/api/booked-slots", async (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json({ error: "Date required" });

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
          `${current.getHours().toString().padStart(2, "0")}:${current.getMinutes().toString().padStart(2, "0")}`,
        );
        current = new Date(current.getTime() + 30 * 60 * 1000);
      }
      return blocked;
    });

    res.json({ bookedSlots });
  } catch (err) {
    console.error("Error fetching slots:", err);
    res.status(500).json({ error: "Failed to fetch booked slots" });
  }
});

async function sendConfirmationEmail({
  name,
  email,
  service,
  date,
  time,
  duration,
}) {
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
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
          <p><strong>Duration:</strong> ${duration} minutes</p>
        </div>
        <p>A calendar invite has been sent to your email.</p>
        <p>If you need to reschedule or cancel, please contact us.</p>
        <br/>
        <p>Thank you for choosing ASCENCIO!</p>
      </div>
    `,
  });
  console.log("Confirmation email sent to", email);
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ ASCENCIO Backend running on http://localhost:${PORT}`);
  console.log(`📅 Google Calendar API ready`);
});
