import { NextResponse } from "next/server";
import { formatFields, sendNotification } from "@/lib/mailer";

const REQUIRED = ["fullName", "email", "role", "skills"];
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (typeof data.website === "string" && data.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  for (const field of REQUIRED) {
    const value = data[field];
    if (typeof value !== "string" || value.trim().length < 2) {
      return NextResponse.json({ ok: false, error: `Please complete the ${field} field.` }, { status: 400 });
    }
  }

  const email = String(data.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const resume = data.resume as { filename?: string; content?: string } | undefined;
  let attachments: Array<{ filename: string; content: string }> | undefined;

  if (resume?.content && resume?.filename) {
    // base64 length ≈ 4/3 of byte size
    if (resume.content.length > MAX_RESUME_BYTES * 1.4) {
      return NextResponse.json({ ok: false, error: "Resume must be 5MB or smaller." }, { status: 413 });
    }
    attachments = [{ filename: resume.filename, content: resume.content }];
  }

  const { website: _website, resume: _resume, ...payload } = data;

  // Log a non-identifying summary only. Personal data is never written to logs.
  console.info(
    "[candidate-application]",
    JSON.stringify({
      at: new Date().toISOString(),
      role: data.role,
      experience: data.experience,
      hasResume: Boolean(resume?.filename),
    }),
  );

  const result = await sendNotification({
    subject: `Candidate application — ${String(data.role)}`,
    text: formatFields(payload),
    replyTo: email,
    attachments,
  });

  return NextResponse.json({ ok: true, emailed: result.sent });
}
