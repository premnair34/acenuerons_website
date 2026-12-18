'use client';

import { useState } from 'react';
import Link from 'next/link';
import { site } from '@/lib/site';

// The site is a static export (GitHub Pages), so the form posts to a form service.
// Set NEXT_PUBLIC_FORM_ENDPOINT to your Formspree form URL, e.g. https://formspree.io/f/abcdwxyz
// Without it, the form opens the visitor's email app with the message filled in.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (data.website) return; // spam trap filled in: ignore silently
    if (!data.name || !data.message || !EMAIL_RE.test(data.email || '')) {
      setStatus({ state: 'err', message: 'Please add your name, a valid email and a message.' });
      return;
    }
    if (data.consent !== 'on') {
      setStatus({ state: 'err', message: 'Please agree to the Privacy Policy so we can respond.' });
      return;
    }

    const payload = {
      name: data.name,
      email: data.email,
      company: data.company || '',
      phone: data.phone || '',
      topic: data.topic || '',
      message: data.message,
      consent: `Given on ${new Date().toISOString()}`,
      _subject: `New website enquiry: ${data.topic || 'General'} from ${data.name}`,
    };

    if (!ENDPOINT) {
      const body = Object.entries(payload)
        .filter(([k]) => k !== '_subject')
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n');
      const to = site.emailHref.replace('mailto:', '');
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ state: 'ok', message: 'Your email app should open with your message. Please press send there.' });
      return;
    }

    setStatus({ state: 'sending', message: '' });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('send failed');
      form.reset();
      setStatus({ state: 'ok', message: 'Thank you. Our team will get back to you shortly.' });
    } catch {
      setStatus({ state: 'err', message: `We could not send your message. Please call ${site.phoneDisplay} or email ${site.email}.` });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Full name *</label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="email">Work email *</label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={160} />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" autoComplete="organization" maxLength={160} />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="topic">What do you need help with?</label>
        <select id="topic" name="topic" defaultValue="Data Engineering">
          <option>Data Engineering</option>
          <option>ETL &amp; ELT</option>
          <option>Data Analytics &amp; BI</option>
          <option>Data Talent</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Tell us about your project *</label>
        <textarea id="message" name="message" required maxLength={4000} />
      </div>
      <label className="consent" htmlFor="consent">
        <input id="consent" name="consent" type="checkbox" required />
        <span>
          I agree that ACENEURONS may use these details to respond to my enquiry, as described in the{' '}
          <Link href="/privacy-policy">Privacy Policy</Link>. *
        </span>
      </label>
      {/* Hidden field that only bots fill in */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
        <button type="submit" className="btn btn-primary" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p className={`form-status ${status.state === 'ok' ? 'ok' : status.state === 'err' ? 'err' : ''}`} role="status" aria-live="polite">
          {status.message}
        </p>
      </div>
    </form>
  );
}
