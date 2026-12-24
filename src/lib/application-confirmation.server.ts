function envValue(name: string) {
  const raw = process.env[name]?.trim() ?? "";
  if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
    return raw.slice(1, -1).trim();
  }
  return raw;
}

export async function sendApplicationConfirmation(email: string, applicationId: string): Promise<boolean> {
  const key = envValue("RESEND_API_KEY");
  if (!key) {
    console.error("Application confirmation skipped: RESEND_API_KEY is not set.");
    return false;
  }
  const from = envValue("RESEND_FROM_EMAIL") || "RWAHub Recruitment <support@rwahubassets.com>";
  const replyTo = envValue("RESEND_REPLY_TO") || "support@rwahubassets.com";
  const subject = "RWAHub – Application Received & Next Steps";
  const text = "Thank you for applying to RWAHub. As the next step, please review the Web3 Strategic Business Cooperation document. Contact support@rwahubassets.com for a browser-accessible copy, then reply with your initial thoughts, potential opportunities and suggestions. No software installation or wallet connection is required.";
  const html = `<div style="font-family:Arial,sans-serif;background:#f6f7f9;padding:24px"><div style="max-width:600px;margin:auto;background:white;border:1px solid #ddd;border-radius:12px;padding:32px;color:#222"><h1>RWAHub</h1><hr><h2>Application Received — Next Steps</h2><p>Thank you for applying to RWAHub.</p><p>Please review the <strong>Web3 Strategic Business Cooperation</strong> document. Contact <a href="mailto:support@rwahubassets.com">support@rwahubassets.com</a> for a browser-accessible copy.</p><p>Reply with your initial thoughts, potential opportunities and suggestions. No software installation or wallet connection is required.</p><p>Best regards,<br>RWAHub Recruitment Team</p></div></div>`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `application-confirmation/${applicationId}` },
    body: JSON.stringify({ from, to: [email], reply_to: replyTo, subject, text, html }),
  });
  if (!response.ok) {
    const detail = await response.text();
    console.error("Application confirmation rejected", response.status, detail.slice(0, 500));
    return false;
  }
  return true;
}
