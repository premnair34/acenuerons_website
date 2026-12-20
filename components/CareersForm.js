'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { site, talentRoles } from '@/lib/site';

// Careers "Send Your Profile" form with CV upload.
// It posts straight to FormSubmit (formsubmit.co), which emails every submission, CV attached,
// to site.careersFormAction (careers@aceneurons.com). Free, max 10 MB of attachments.
// First submission: FormSubmit emails careers@aceneurons.com an "Activate" link; click it once.
// After activation FormSubmit sends a random alias; set careersFormAction to
// https://formsubmit.co/<alias> to hide the address from the page source.
const MAX_BYTES = 10 * 1024 * 1024;
const ACCEPT = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

export default function CareersForm() {
  const [sent, setSent] = useState(false);
  const [fileError, setFileError] = useState('');
  const id = (name) => `careers-${name}`;

  // FormSubmit sends the visitor back here with ?sent=1 after a successful submission.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('sent') === '1') setSent(true);
  }, []);

  function onFile(event) {
    const input = event.currentTarget;
    const file = input.files && input.files[0];
    let msg = '';
    if (file && file.size > MAX_BYTES) msg = 'Your CV must be 10 MB or smaller.';
    else if (file && !/\.(pdf|docx?)$/i.test(file.name)) msg = 'Please upload a PDF or Word document.';
    input.setCustomValidity(msg);
    setFileError(msg);
  }

  if (sent) {
    return (
      <div className="card" role="status">
        <h3 style={{ marginTop: 0 }}>Thank you. We have received your profile.</h3>
        <p>
          Our team will be in touch when a role matches your skills. For anything else, email{' '}
          <a href={site.careersEmailHref}>{site.careersEmail}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="form" method="POST" action={site.careersFormAction} encType="multipart/form-data">
      <input type="hidden" name="_subject" value="New careers profile from the Aceneurons website" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value={`${site.url}/careers/?sent=1#talent-network`} />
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
        <div className="field">
          <label htmlFor={id('profile')}>LinkedIn or portfolio link</label>
          <input id={id('profile')} name="profile" type="url" inputMode="url" placeholder="https://" maxLength={300} />
        </div>
        <div className="field">
          <label htmlFor={id('phone')}>Phone (optional)</label>
          <input id={id('phone')} name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
      </div>
      <div className="field">
        <label htmlFor={id('area')}>Area of expertise</label>
        <select id={id('area')} name="area" defaultValue={talentRoles[0]}>
          {[...talentRoles, 'Other'].map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={id('cv')}>Upload your CV (PDF or Word, max 10 MB)</label>
        <input id={id('cv')} name="attachment" type="file" accept={ACCEPT} onChange={onFile} aria-describedby={id('cv-err')} />
        {fileError ? <p id={id('cv-err')} className="form-status err" style={{ margin: '6px 0 0' }}>{fileError}</p> : null}
      </div>
      <div className="field">
        <label htmlFor={id('message')}>Tell us about your experience *</label>
        <textarea id={id('message')} name="message" required maxLength={4000} />
      </div>
      <label className="consent" htmlFor={id('consent')}>
        <input id={id('consent')} name="consent" type="checkbox" value="Agreed to the Privacy Policy" required />
        <span>
          I agree that ACENEURONS may use these details to respond to me, as described in the{' '}
          <Link href="/privacy-policy">Privacy Policy</Link>. *
        </span>
      </label>
      {/* Hidden field that only bots fill in; FormSubmit drops submissions where it has a value */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={id('honey')}>Leave empty</label>
        <input id={id('honey')} name="_honey" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', justifySelf: 'start' }}>Send Your Profile</button>
    </form>
  );
}
