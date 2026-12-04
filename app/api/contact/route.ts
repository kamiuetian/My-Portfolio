import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 12000) return NextResponse.json({ error: "Message is too long." }, { status: 400 });
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid message");
    data = parsed;
  } catch {
    return NextResponse.json({ error: "Enter a valid name, email and message." }, { status: 400 });
  }
  const fullName = typeof data.fullName === "string" ? data.fullName.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const description = typeof data.description === "string" ? data.description.trim() : "";
  if (!fullName || fullName.length > 100 || /[\r\n]/.test(fullName) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      !description || description.length > 5000) {
    return NextResponse.json({ error: "Check your name, email and message." }, { status: 400 });
  }
  if (process.env.CONTACT_FORM_ENABLED !== "true" || !process.env.SEND_EMAIL || !process.env.PASS) {
    return NextResponse.json({ error: "The form is unavailable. Please email directly." }, { status: 503 });
  }
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com", port: 465, secure: true,
      connectionTimeout: 10000, socketTimeout: 15000,
      auth: { user: process.env.SEND_EMAIL, pass: process.env.PASS },
    });
    const info = await transporter.sendMail({
      from: process.env.SEND_EMAIL,
      replyTo: email,
      to: process.env.SEND_EMAIL,
      subject: `Portfolio inquiry from ${fullName}`,
      text: `Name: ${fullName}\nEmail: ${email}\n\n${description}`,
    });
    return NextResponse.json({ messageId: info.messageId });
  } catch {
    return NextResponse.json({ error: "Message could not be sent. Please try again or email directly." }, { status: 502 });
  }
}
