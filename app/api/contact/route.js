import { NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value, max) {
  return String(value ?? '').trim().slice(0, max);
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this in.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const entry = {
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    company: clean(body.company, 160),
    phone: clean(body.phone, 40),
    topic: clean(body.topic, 80),
    message: clean(body.message, 4000),
  };

  if (!entry.name || !entry.message || !EMAIL_RE.test(entry.email)) {
    return NextResponse.json({ error: 'Please add your name, a valid email and a message.' }, { status: 400 });
  }

  if (body.consent !== 'on' && body.consent !== true) {
    return NextResponse.json({ error: 'Please agree to the Privacy Policy so we can respond.' }, { status: 400 });
  }
  entry.consent = `Given on ${new Date().toISOString()}`;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || 'Aceneurons Website <onboarding@resend.dev>';

  if (!apiKey || !to) {
    // Email delivery is not configured yet: keep the enquiry in the server log.
    console.log('[contact] New enquiry (email not configured):', entry);
    return NextResponse.json({ ok: true });
  }

  const rows = Object.entries(entry)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;font-weight:600">${k}</td><td style="padding:4px 0">${escapeHtml(v || '-')}</td></tr>`)
    .join('');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: to.split(',').map((s) => s.trim()),
      reply_to: entry.email,
      subject: `New website enquiry: ${entry.topic || 'General'} from ${entry.name}`,
      html: `<h2>New enquiry from the website</h2><table>${rows}</table>`,
    }),
  });

  if (!res.ok) {
    console.error('[contact] Email send failed', res.status, await res.text().catch(() => ''));
    return NextResponse.json({ error: 'We could not send your message. Please call or email us instead.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
