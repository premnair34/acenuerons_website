import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { PhoneIcon } from '@/components/PhoneButton';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Contact',
  description: 'Talk to ACENEURONS about data engineering, ETL & ELT, analytics or data talent.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's solve your next technology challenge."
        lead="Tell us about your data, your platform and what you need. Our engineers will get back to you."
      />
      <section className="section">
        <div className="container split">
          <div style={{ flex: '2 1 520px' }}>
            <ContactForm />
          </div>
          <div style={{ flex: '1 1 300px' }}>
            <div className="card">
              <p className="card-label">Call us</p>
              <p style={{ marginBottom: 20 }}>
                <a href={site.phoneHref} style={{ display: 'inline-flex', gap: 10, alignItems: 'center', fontWeight: 700, fontSize: 18 }}>
                  <PhoneIcon /> {site.phoneDisplay}
                </a>
              </p>
              <p className="card-label">Email</p>
              <p>
                <a href={site.emailHref} style={{ fontWeight: 700 }}>{site.email}</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
