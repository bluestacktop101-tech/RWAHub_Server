import { defineEventHandler, readRawBody, getHeader, setResponseStatus } from 'h3';
import { createHmac, timingSafeEqual } from 'node:crypto';

export default defineEventHandler(async event => {
  const fail = (status) => { setResponseStatus(event, status); return { ok: false }; };
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  const apiKey = process.env.RESEND_API_KEY;
  const domain = process.env.RESEND_REPLY_DOMAIN;
  const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !apiKey || !domain || !url || !key) return fail(503);
  const raw = await readRawBody(event);
  const id = getHeader(event, 'svix-id');
  const ts = getHeader(event, 'svix-timestamp');
  const sig = getHeader(event, 'svix-signature');
  if (!raw || !id || !ts || !sig || !/^\d+$/.test(ts) || Math.abs(Date.now()/1000 - Number(ts)) > 300) return fail(401);
  const expected = createHmac('sha256', Buffer.from(secret.replace(/^whsec_/, ''), 'base64')).update(`${id}.${ts}.${raw}`).digest();
  if (!sig.split(' ').some(s => { const [v,b] = s.split(','); if(v !== 'v1' || !b) return false; const actual = Buffer.from(b,'base64'); return actual.length === expected.length && timingSafeEqual(actual, expected); })) return fail(401);
  try {
    const payload = JSON.parse(raw);
    if (payload.type !== 'email.received') return { ok: true };
    const providerId = payload.data?.email_id;
    if (typeof providerId !== 'string' || !providerId) return fail(400);
    const response = await fetch(`https://api.resend.com/emails/receiving/${encodeURIComponent(providerId)}`, { headers: { Authorization: `Bearer ${apiKey}` } });
    if (!response.ok) return fail(502);
    const mail = await response.json();
    const recipients = Array.isArray(mail.to) ? mail.to : [];
    const matches = recipients.map(r => /^candidate-([0-9a-f-]{36})@(.+)$/i.exec(r)).filter(m => m && m[2].toLowerCase() === domain.toLowerCase());
    if (matches.length !== 1) return { ok: true, ignored: true };
    const applicationId = matches[0][1];
    const headers = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
    const candidate = await fetch(`${url}/rest/v1/job_applications?id=eq.${encodeURIComponent(applicationId)}&select=email`, { headers });
    if (!candidate.ok) return fail(502);
    const email = (await candidate.json())[0]?.email;
    const sender = String(mail.from || '').trim();
    const address = (/<([^<>]+)>$/.exec(sender)?.[1] || sender).toLowerCase();
    if (!email || address !== email.toLowerCase()) return { ok: true, ignored: true };
    const body = typeof mail.text === 'string' && mail.text.trim() ? mail.text : '[HTML-only email: view original in Resend dashboard]';
    const saved = await fetch(`${url}/rest/v1/candidate_email_messages?on_conflict=provider_id`, { method: 'POST', headers: { ...headers, Prefer: 'resolution=ignore-duplicates,return=minimal' }, body: JSON.stringify({ application_id: applicationId, direction: 'inbound', provider_id: providerId, subject: String(mail.subject || '(No subject)').slice(0,200), body: body.slice(0,100000) }) });
    if (!saved.ok) return fail(502);
    return { ok: true };
  } catch { return fail(500); }
});
