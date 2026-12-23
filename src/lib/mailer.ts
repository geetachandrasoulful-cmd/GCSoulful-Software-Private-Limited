type Attachment = { filename: string; content: string };

/**
 * Parse a comma/semicolon-separated recipient list from an env var into a
 * deduped array of addresses. ENQUIRY_TO_EMAIL may hold several inboxes,
 * e.g. "office@gcsoulful.com, geetachandrasoulful@gmail.com" — Resend then
 * delivers one copy to each.
 */
export function parseRecipients(raw: string | undefined): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const recipients: string[] = [];
  for (const part of raw.split(/[,;]/)) {
    const email = part.trim();
    if (!email || seen.has(email.toLowerCase())) continue;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) continue;
    seen.add(email.toLowerCase());
    recipients.push(email);
  }
  return recipients;
}

export async function sendNotification({
  subject,
  text,
  replyTo,
  attachments,
}: {
  subject: string;
  text: string;
  replyTo?: string;
  attachments?: Attachment[];
}): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipients = parseRecipients(process.env.ENQUIRY_TO_EMAIL);
  const from = process.env.ENQUIRY_FROM_EMAIL ?? "GCSoulful Website <onboarding@resend.dev>";

  const fail = (reason: string): { sent: boolean; reason: string } => {
    // Reason strings contain only provider status/config state — never
    // recipient addresses or submission content. Safe to log for diagnosis
    // in the host's log viewer (e.g. Amplify logs).
    console.warn(`[mailer] notification not sent: ${reason}`);
    return { sent: false, reason };
  };

  if (!apiKey || recipients.length === 0) {
    return fail(
      !apiKey
        ? "Email provider not configured (RESEND_API_KEY missing)"
        : "Email provider not configured (no valid ENQUIRY_TO_EMAIL recipients)",
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: recipients,
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
        ...(attachments && attachments.length ? { attachments } : {}),
      }),
    });

    if (!response.ok) {
      return fail(`Provider responded ${response.status}`);
    }
    return { sent: true };
  } catch {
    return fail("Network error");
  }
}

export function formatFields(data: Record<string, unknown>): string {
  return Object.entries(data)
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== "")
    .map(([key, value]) => `${labelFor(key)}: ${Array.isArray(value) ? value.join(", ") : String(value)}`)
    .join("\n");
}

function labelFor(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
}
