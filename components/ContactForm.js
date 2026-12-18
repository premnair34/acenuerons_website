'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ state: 'sending', message: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Something went wrong. Please try again.');
      form.reset();
      setStatus({ state: 'ok', message: 'Thank you. Our team will get back to you shortly.' });
    } catch (err) {
      setStatus({ state: 'err', message: err.message });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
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
          <a href="/privacy-policy">Privacy Policy</a>. *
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
