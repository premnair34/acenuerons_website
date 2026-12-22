// POST /api/contact: "Consult an Expert" form. Emails the inquiry to CONTACT_TO via Microsoft 365.
import { sendMail, mailConfigured, table, rateLimited, json, EMAIL_RE } from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const clip = (v, n) => String(v ?? '').trim().slice(0, n);

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }
  if (data.website) return json({ ok: true }); // honeypot filled in: pretend success, send nothing
  if (rateLimited(request)) return json({ ok: false, error: 'Too many requests. Please try again later.' }, 429);

  const f = {
    name: clip(data.name, 120),
    email: clip(data.email, 160),
    company: clip(data.company, 160),
    phone: clip(data.phone, 40),
    area: clip(data.area, 80),
    message: clip(data.message, 4000),
  };
  if (!f.name || !f.message || !EMAIL_RE.test(f.email)) return json({ ok: false, error: 'Please add your name, a valid email and a message.' }, 400);
  if (data.consent !== 'on' && data.consent !== true) return json({ ok: false, error: 'Please agree to the Privacy Policy.' }, 400);
  if (!mailConfigured()) return json({ ok: false, error: 'Email is not configured.' }, 503);

  try {
    await sendMail({
      to: process.env.CONTACT_TO || 'info@aceneurons.com',
      subject: `Consult an Expert: ${f.area || 'General'} - ${f.name}`,
      replyTo: { name: f.name, address: f.email },
      html:
        `<p style="font-family:Arial,sans-serif;font-size:15px;color:#142738">New inquiry from the Aceneurons website.</p>` +
        table([
          ['Name', f.name],
          ['Email', f.email],
          ['Company', f.company],
          ['Phone', f.phone],
          ['Area of interest', f.area],
          ['Message', f.message],
          ['Consent', `Agreed to the Privacy Policy on ${new Date().toISOString()}`],
        ]),
    });
    return json({ ok: true });
  } catch (err) {
    console.error('[api/contact]', err);
    return json({ ok: false, error: 'We could not send your message.' }, 502);
  }
}
