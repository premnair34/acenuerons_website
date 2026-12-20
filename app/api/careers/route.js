// POST /api/careers: careers "Send Your Profile" form (multipart, optional CV).
// Emails the details, CV attached, to CAREERS_TO via Microsoft 365.
import { sendMail, mailConfigured, table, rateLimited, json, EMAIL_RE } from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Graph sends attachments up to ~3 MB inline; keep CVs under that.
const MAX_CV_BYTES = 3 * 1024 * 1024;
const TYPES = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

const clip = (v, n) => String(v ?? '').trim().slice(0, n);

// Check the file really is what its extension says (PDF, legacy Word, or DOCX zip).
function matchesType(ext, bytes) {
  const b = bytes.subarray(0, 8);
  if (ext === 'pdf') return b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46; // %PDF
  if (ext === 'docx') return b[0] === 0x50 && b[1] === 0x4b; // PK zip
  if (ext === 'doc') return b[0] === 0xd0 && b[1] === 0xcf && b[2] === 0x11 && b[3] === 0xe0; // OLE2
  return false;
}

export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }
  if (form.get('website')) return json({ ok: true }); // honeypot
  if (rateLimited(request)) return json({ ok: false, error: 'Too many requests. Please try again later.' }, 429);

  const f = {
    name: clip(form.get('name'), 120),
    email: clip(form.get('email'), 160),
    profile: clip(form.get('profile'), 300),
    phone: clip(form.get('phone'), 40),
    area: clip(form.get('area'), 80),
    message: clip(form.get('message'), 4000),
  };
  if (!f.name || !f.message || !EMAIL_RE.test(f.email)) return json({ ok: false, error: 'Please add your name, a valid email and your experience.' }, 400);
  if (!form.get('consent')) return json({ ok: false, error: 'Please agree to the Privacy Policy.' }, 400);

  const attachments = [];
  const cv = form.get('cv');
  if (cv && typeof cv === 'object' && cv.size > 0) {
    const ext = (cv.name.split('.').pop() || '').toLowerCase();
    if (!TYPES[ext]) return json({ ok: false, error: 'Please upload your CV as a PDF or Word document.' }, 400);
    if (cv.size > MAX_CV_BYTES) return json({ ok: false, error: 'Your CV must be 3 MB or smaller.' }, 413);
    const bytes = new Uint8Array(await cv.arrayBuffer());
    if (!matchesType(ext, bytes)) return json({ ok: false, error: 'That file does not look like a PDF or Word document.' }, 400);
    const safeName = `CV - ${f.name.replace(/[^\p{L}\p{N} ._-]/gu, '').slice(0, 60) || 'candidate'}.${ext}`;
    attachments.push({ name: safeName, contentType: TYPES[ext], contentBase64: Buffer.from(bytes).toString('base64') });
  }
  if (!mailConfigured()) return json({ ok: false, error: 'Email is not configured.' }, 503);

  try {
    await sendMail({
      to: process.env.CAREERS_TO || 'careers@aceneurons.com',
      subject: `Careers profile: ${f.area || 'General'} - ${f.name}`,
      replyTo: { name: f.name, address: f.email },
      attachments,
      html:
        `<p style="font-family:Arial,sans-serif;font-size:15px;color:#142738">New careers profile from the Aceneurons website.</p>` +
        table([
          ['Name', f.name],
          ['Email', f.email],
          ['LinkedIn or portfolio', f.profile],
          ['Phone', f.phone],
          ['Area of expertise', f.area],
          ['Experience', f.message],
          ['CV', attachments.length ? 'Attached' : 'Not provided'],
          ['Consent', `Agreed to the Privacy Policy on ${new Date().toISOString()}`],
        ]),
    });
    return json({ ok: true });
  } catch (err) {
    console.error('[api/careers]', err);
    return json({ ok: false, error: 'We could not send your profile.' }, 502);
  }
}
