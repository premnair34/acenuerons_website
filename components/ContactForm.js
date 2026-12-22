'use client';

import { useState } from 'react';
import Link from 'next/link';
import { site, areasOfInterest, talentRoles, basePath } from '@/lib/site';

// On a server host (Netlify, NEXT_PUBLIC_FORMS_API=1) the form posts to our own /api/contact route,
// which emails the inquiry through Microsoft 365 (lib/mailer.js).
// On the static GitHub Pages build there is no server, so it falls back to a form service:
//   - Web3Forms (default): set NEXT_PUBLIC_WEB3FORMS_KEY to the access key from web3forms.com
//   - or Formspree: set NEXT_PUBLIC_FORM_ENDPOINT to the form URL, e.g. https://formspree.io/f/abcdwxyz
// With neither, the form opens the visitor's email app with the message filled in.
const USE_API = process.env.NEXT_PUBLIC_FORMS_API === '1';
const WEB3FORMS_KEY = USE_API ? '' : process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '';
const ENDPOINT = USE_API
  ? `${basePath}/api/contact/`
  : WEB3FORMS_KEY
    ? 'https://api.web3forms.com/submit'
    : process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// variant: 'contact' (Consult an Expert) or 'talent' (Careers talent network)
export default function ContactForm({ variant = 'contact' }) {
  const talent = variant === 'talent';
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const id = (name) => `${variant}-${name}`;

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
      form: talent ? 'Careers profile' : 'Consult an Expert',
      name: data.name,
      email: data.email,
      company: data.company || '',
      phone: data.phone || '',
      area: data.area || '',
      profile: data.profile || '',
      message: data.message,
      consent: `Given on ${new Date().toISOString()}`,
      _subject: talent
        ? `Careers profile: ${data.area || 'General'} - ${data.name}`
        : `Consult an Expert: ${data.area || 'General'} - ${data.name}`,
    };
    const body = USE_API
      ? { ...data, consent: data.consent }
      : WEB3FORMS_KEY
      ? {
          access_key: WEB3FORMS_KEY,
          subject: payload._subject,
          from_name: 'Aceneurons website',
          replyto: payload.email,
          ...Object.fromEntries(Object.entries(payload).filter(([k]) => k !== '_subject')),
        }
      : { ...payload, _replyto: payload.email };

    if (!ENDPOINT) {
      const body = Object.entries(payload)
        .filter(([k, v]) => k !== '_subject' && v)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n');
      window.location.href = `${talent ? site.careersEmailHref : site.emailHref}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ state: 'ok', message: 'Your email app should open with your message. Please press send there.' });
      return;
    }

    setStatus({ state: 'sending', message: '' });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || result.success === false || result.ok === false) throw new Error(result.error || 'send failed');
      form.reset();
      setStatus({
        state: 'ok',
        message: talent
          ? 'Thank you. We have received your profile and will be in touch when a role matches your skills.'
          : `Thank you. An ACENEURONS engineer will respond within ${site.responseTime}.`,
      });
    } catch {
      setStatus({ state: 'err', message: talent ? `We could not send your profile. Please email it to ${site.careersEmail}.` : `We could not send your message. Please call ${site.phoneDisplay} or email ${site.email}.` });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor={id('name')}>Name *</label>
          <input id={id('name')} name="name" type="text" autoComplete="name" required maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor={id('email')}>Email *</label>
          <input id={id('email')} name="email" type="email" autoComplete="email" required maxLength={160} />
        </div>
      </div>
      <div className="form-row">
        {talent ? (
          <div className="field">
            <label htmlFor={id('profile')}>LinkedIn or portfolio link</label>
            <input id={id('profile')} name="profile" type="url" inputMode="url" placeholder="https://" maxLength={300} />
          </div>
        ) : (
          <div className="field">
            <label htmlFor={id('company')}>Company</label>
            <input id={id('company')} name="company" type="text" autoComplete="organization" maxLength={160} />
          </div>
        )}
        <div className="field">
          <label htmlFor={id('phone')}>Phone (optional)</label>
          <input id={id('phone')} name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
      </div>
      <div className="field">
        <label htmlFor={id('area')}>{talent ? 'Area of expertise' : 'Area of interest'}</label>
        <select id={id('area')} name="area" defaultValue={talent ? talentRoles[0] : areasOfInterest[0]}>
          {(talent ? [...talentRoles, 'Other'] : areasOfInterest).map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={id('message')}>{talent ? 'Tell us about your experience *' : 'How can we help? *'}</label>
        <textarea id={id('message')} name="message" required maxLength={4000} />
      </div>
      <label className="consent" htmlFor={id('consent')}>
        <input id={id('consent')} name="consent" type="checkbox" required />
        <span>
          I agree that ACENEURONS may use these details to respond to me, as described in the{' '}
          <Link href="/privacy-policy">Privacy Policy</Link>. *
        </span>
      </label>
      {/* Hidden field that only bots fill in */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
        <button type="submit" className="btn btn-primary" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : talent ? 'Send Your Profile' : 'Consult an Expert'}
        </button>
        <p className={`form-status ${status.state === 'ok' ? 'ok' : status.state === 'err' ? 'err' : ''}`} role="status" aria-live="polite">
          {status.message}
        </p>
      </div>
    </form>
  );
}
