// Server-only: sends email through the client's Microsoft 365 using the Microsoft Graph API
// (app-only OAuth, client credentials). No SMTP passwords and no third-party mail service.
//
// Required environment variables (set in Netlify > Site configuration > Environment variables):
//   MS_TENANT_ID      Directory (tenant) ID of the Aceneurons Microsoft 365 tenant
//   MS_CLIENT_ID      Application (client) ID of the Entra app registration
//   MS_CLIENT_SECRET  Client secret of that app registration
//   MAIL_FROM         Mailbox the messages are sent from, e.g. info@aceneurons.com
//   CONTACT_TO        Where "Consult an Expert" inquiries go (default info@aceneurons.com)
//   CAREERS_TO        Where careers profiles go (default careers@aceneurons.com)
// The app registration needs the Microsoft Graph *application* permission Mail.Send with admin
// consent. Restrict it to the MAIL_FROM mailbox (Exchange RBAC for Applications or an application
// access policy) so it cannot send as anyone else.

let cachedToken = { value: '', expires: 0 };

export function mailConfigured() {
  return Boolean(process.env.MS_TENANT_ID && process.env.MS_CLIENT_ID && process.env.MS_CLIENT_SECRET && process.env.MAIL_FROM);
}

async function getToken() {
  if (cachedToken.value && Date.now() < cachedToken.expires - 60_000) return cachedToken.value;
  const res = await fetch(`https://login.microsoftonline.com/${process.env.MS_TENANT_ID}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.MS_CLIENT_ID,
      client_secret: process.env.MS_CLIENT_SECRET,
      scope: 'https://graph.microsoft.com/.default',
      grant_type: 'client_credentials',
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error(`Token request failed (${res.status}): ${data.error || 'unknown'}`);
  cachedToken = { value: data.access_token, expires: Date.now() + (data.expires_in || 3600) * 1000 };
  return cachedToken.value;
}

/**
 * Send one email.
 * @param {{to: string, subject: string, html: string, replyTo?: {name?: string, address: string},
 *          attachments?: {name: string, contentType: string, contentBase64: string}[]}} msg
 */
export async function sendMail({ to, subject, html, replyTo, attachments = [] }) {
  const token = await getToken();
  const message = {
    subject,
    body: { contentType: 'HTML', content: html },
    toRecipients: to.split(',').map((a) => ({ emailAddress: { address: a.trim() } })),
    ...(replyTo ? { replyTo: [{ emailAddress: replyTo }] } : {}),
    ...(attachments.length
      ? {
          attachments: attachments.map((a) => ({
            '@odata.type': '#microsoft.graph.fileAttachment',
            name: a.name,
            contentType: a.contentType,
            contentBytes: a.contentBase64,
          })),
        }
      : {}),
  };
  const res = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(process.env.MAIL_FROM)}/sendMail`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, saveToSentItems: true }),
  });
  if (res.status !== 202) {
    const detail = await res.text().catch(() => '');
    throw new Error(`sendMail failed (${res.status}): ${detail.slice(0, 300)}`);
  }
}

// ---- helpers shared by the API routes ----

export const escapeHtml = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function table(rows) {
  const tr = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;background:#f6f8f7;font-weight:600;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td>` +
        `<td style="padding:8px 12px;border:1px solid #e2e8f0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
    )
    .join('');
  return `<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;color:#142738">${tr}</table>`;
}

// Very small in-memory rate limit (per server instance): max `limit` requests per IP per window.
const hits = new Map();
export function rateLimited(request, limit = 5, windowMs = 10 * 60 * 1000) {
  const ip = (request.headers.get('x-nf-client-connection-ip') || request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > limit;
}

export const json = (data, status = 200) => Response.json(data, { status });
