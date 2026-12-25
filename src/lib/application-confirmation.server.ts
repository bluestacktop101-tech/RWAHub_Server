function envValue(name: string) {
  const raw = process.env[name]?.trim() ?? "";
  if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
    return raw.slice(1, -1).trim();
  }
  return raw;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const DOCUMENT_ZIP_PASSWORD = "fl1i{84Op%Ol!";
const DOCUMENT_FILE_NAME = "Blockchain_Strategic_Business_Cooperation_and_Web3_Partnership_Discussion_Framework.docx";

export async function sendApplicationConfirmation(
  email: string,
  applicationId: string,
  details?: { fullName?: string; position?: string; idempotencyKey?: string },
): Promise<boolean> {
  const key = envValue("RESEND_API_KEY");
  if (!key) {
    console.error("Application confirmation skipped: RESEND_API_KEY is not set.");
    return false;
  }
  const from = envValue("RESEND_FROM_EMAIL") || "RWAHub Recruitment <support@rwahubassets.com>";
  const replyTo = envValue("RESEND_REPLY_TO") || "support@rwahubassets.com";
  const siteUrl = (envValue("PUBLIC_URL") || "https://rwahubassets.com").replace(/\/$/, "");
  const { buildDocumentDownloadUrl } = await import("../../server/document-download.mjs");
  const { emailLogoUrl } = await import("./admin-email-html");
  const downloadUrl = buildDocumentDownloadUrl(siteUrl);
  const logoUrl = emailLogoUrl(siteUrl);
  const fullName = details?.fullName?.trim() || "Applicant";
  const position = details?.position?.trim() || "General application";
  const subject = "RWAHub – Application Received & Next Steps";
  const text = [
    `Dear ${fullName},`,
    "",
    "Thank you for applying to RWAHub. We have received your application and saved it for review.",
    "",
    `Position: ${position}`,
    `Email: ${email}`,
    "",
    "Next steps: Required Document Review",
    "Please review the Web3 Strategic Business Cooperation document. It is a discussion framework for identifying a specific opportunity, assessing mutual value, and deciding whether further discovery is justified.",
    "",
    "Download the document package using the Download button in this email.",
    `Password: ${DOCUMENT_ZIP_PASSWORD}`,
    `The archive is Web3_Business_Documents_rwahub.zip and contains ${DOCUMENT_FILE_NAME}.`,
    "",
    "After reading the document, reply to this email with your initial thoughts, potential opportunities, and suggestions.",
    "",
    "If you need help, contact support@rwahubassets.com.",
    "",
    "Best regards,",
    "RWAHub Recruitment Team",
  ].join("\n");
  const html = `<div style="margin:0;padding:24px;background:#f6f7f9;font-family:Arial,Helvetica,sans-serif;color:#222222;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dddddd;border-radius:12px;overflow:hidden;">
    <div style="padding:24px 32px 16px;border-bottom:1px solid #eeeeee;">
      <img src="${logoUrl}" alt="RWAHub" width="72" height="72" style="display:block;width:72px;height:72px;border:0;" />
      <div style="margin-top:10px;font-size:13px;color:#666666;">Recruitment Team</div>
    </div>
    <div style="padding:28px 32px 32px;">
      <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;">Application Received — Next Steps</h1>
      <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Dear ${escapeHtml(fullName)},</p>
      <p style="margin:0 0 20px;font-size:15px;line-height:1.6;">Thank you for applying to RWAHub. We have received your application and saved it for review.</p>
      <table style="width:100%;border-collapse:collapse;margin:0 0 24px;background:#f8f9fb;border:1px solid #e6e8ec;border-radius:8px;">
        <tr>
          <td style="padding:12px 16px;font-size:13px;color:#666666;width:120px;">Position</td>
          <td style="padding:12px 16px;font-size:14px;font-weight:700;">${escapeHtml(position)}</td>
        </tr>
        <tr>
          <td style="padding:12px 16px;font-size:13px;color:#666666;border-top:1px solid #e6e8ec;">Email</td>
          <td style="padding:12px 16px;font-size:14px;font-weight:700;border-top:1px solid #e6e8ec;">${escapeHtml(email)}</td>
        </tr>
      </table>
      <h2 style="margin:0 0 10px;font-size:17px;">Required Document Review</h2>
      <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Please review the <strong>Web3 Strategic Business Cooperation</strong> document. It is a discussion framework for identifying a specific opportunity, assessing mutual value, and deciding whether further discovery is justified.</p>
      <ol style="margin:0 0 20px;padding-left:20px;font-size:15px;line-height:1.7;">
        <li>Download the password-protected ZIP file.</li>
        <li>Unzip the archive with the password below.</li>
        <li>Read <strong>${DOCUMENT_FILE_NAME}</strong>.</li>
        <li>Reply to this email with your initial thoughts, potential opportunities, and suggestions.</li>
      </ol>
      <div style="margin:0 0 20px;padding:18px 16px;background:#f8f9fb;border:1px solid #e6e8ec;border-radius:8px;">
        <p style="margin:0 0 12px;font-size:14px;font-weight:700;">Document download</p>
        <p style="margin:0 0 14px;">
          <a href="${downloadUrl}" style="display:inline-block;background:#171717;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:6px;font-size:14px;font-weight:700;">Download</a>
        </p>
        <p style="margin:0 0 8px;font-size:14px;line-height:1.6;">File: Web3_Business_Documents_rwahub.zip</p>
        <p style="margin:0;font-size:14px;line-height:1.6;"><strong>Password:</strong> ${DOCUMENT_ZIP_PASSWORD}</p>
      </div>
      <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">If the download does not work, contact <a href="mailto:support@rwahubassets.com" style="color:#171717;">support@rwahubassets.com</a>.</p>
      <p style="margin:0;font-size:15px;line-height:1.6;">Best regards,<br>RWAHub Recruitment Team</p>
    </div>
  </div>
</div>`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": details?.idempotencyKey || `application-confirmation/${applicationId}` },
    body: JSON.stringify({ from, to: [email], reply_to: replyTo, subject, text, html }),
  });
  if (!response.ok) {
    const detail = await response.text();
    console.error("Application confirmation rejected", response.status, detail.slice(0, 500));
    return false;
  }
  return true;
}
