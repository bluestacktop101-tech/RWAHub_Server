export function looksLikeHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

export function escapeEmailText(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function sanitizeEmailHtml(html: string) {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")
    .replace(/<object[\s\S]*?>[\s\S]*?<\/object>/gi, "")
    .replace(/<embed[\s\S]*?>/gi, "")
    .replace(/<link[\s\S]*?>/gi, "")
    .replace(/<meta[\s\S]*?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(['"])\s*javascript:[\s\S]*?\2/gi, '$1="#"');
}

export function emailLogoUrl(siteUrl?: string) {
  const base = String(siteUrl || (typeof process !== "undefined" ? process.env.PUBLIC_URL : "") || "https://rwahubassets.com").replace(/\/$/, "");
  return `${base}/email-logo.jpg`;
}

export function wrapEmailHtml(bodyHtml: string, logoUrl = emailLogoUrl()) {
  return `<div style="margin:0;padding:24px;background:#f6f7f9;font-family:Arial,Helvetica,sans-serif;color:#222222;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dddddd;border-radius:12px;overflow:hidden;">
    <div style="padding:24px 32px 16px;border-bottom:1px solid #eeeeee;">
      <img src="${logoUrl}" alt="RWAHub" width="72" height="72" style="display:block;width:72px;height:72px;border:0;" />
    </div>
    <div style="padding:28px 32px 32px;">${bodyHtml}</div>
  </div>
</div>`;
}

export function toEmailHtml(body: string) {
  const trimmed = body.trim();
  if (looksLikeHtml(trimmed)) return sanitizeEmailHtml(trimmed);
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#222222;white-space:pre-wrap;">${escapeEmailText(trimmed)}</div>`;
}

export function toEmailText(body: string) {
  return body
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .trim();
}
