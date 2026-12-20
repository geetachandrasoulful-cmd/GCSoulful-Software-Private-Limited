import { NextResponse } from "next/server";
import { formatFields, sendNotification } from "@/lib/mailer";

const REQUIRED = ["company", "contactName", "email", "service", "description"];

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot field — bots fill it, humans do not see it.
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
    return NextResponse.json({ ok: false, error: "Please enter a valid business email." }, { status: 400 });
  }

  const { website: _website, ...payload } = data;

  // Log a non-identifying summary only. Personal data is never written to logs.
  console.info(
    "[business-enquiry]",
    JSON.stringify({ at: new Date().toISOString(), service: data.service, resourceCount: data.resourceCount }),
  );

  const result = await sendNotification({
    subject: `Website enquiry — ${String(data.company)}`,
    text: formatFields(payload),
    replyTo: email,
  });

  return NextResponse.json({ ok: true, emailed: result.sent });
}
