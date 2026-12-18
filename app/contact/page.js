import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { PhoneIcon } from '@/components/PhoneButton';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Contact Us',
  description: 'Talk to ACENEURONS about data engineering, ETL & ELT, data analytics or data talent.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Talk to our data engineers."
        lead="Tell us about your data, your platform and what you need. A data engineer, not a sales script, will get back to you."
      />
      <section className="section">
        <div className="container split">
          <div style={{ flex: '2 1 520px' }}>
            <h2 className="h2 h2-sm" style={{ marginBottom: 28 }}>Send us a message</h2>
            <ContactForm />
          </div>
          <aside style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="card info-list">
              <div>
                <p className="card-label">Call us</p>
                <p>
                  <a href={site.phoneHref} style={{ display: 'inline-flex', gap: 10, alignItems: 'center', fontWeight: 700 }}>
                    <PhoneIcon /> {site.phoneDisplay}
                  </a>
                </p>
              </div>
              <div>
                <p className="card-label">Email</p>
                <p><a href={site.emailHref} style={{ fontWeight: 700 }}>{site.email}</a></p>
              </div>
              <div>
                <p className="card-label">Office</p>
                <p>{site.legalName}<br />{site.address}</p>
              </div>
              <div>
                <p className="card-label">Hours</p>
                <p>{site.hours}</p>
              </div>
            </div>
            <div className="card">
              <p className="card-label">What happens next</p>
              <ol className="steps">
                <li>We read your message and reply [within one business day].</li>
                <li>A short call with one of our data engineers to understand your platform and goals.</li>
                <li>A clear proposal: scope, approach, team and timeline.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
