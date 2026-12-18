import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import Reveal from '@/components/Reveal';
import { PhoneIcon } from '@/components/PhoneButton';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMetadata('contact');

const schema = [
  breadcrumbJsonLd('contact'),
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Talk to Our Experts',
    url: `${site.url}/contact/`,
    mainEntity: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      email: site.email,
      address: { '@type': 'PostalAddress', ...site.addressParts },
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: site.phoneHref.replace('tel:', ''), email: site.email, availableLanguage: 'English' },
    },
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Talk to Our Experts"
        title="Talk to engineers who understand the problem."
        lead="Tell us about your data, platforms, security or team needs. An ACENEURONS engineer will get back to you."
      />
      <section className="section">
        <div className="container split">
          <Reveal variant="blur" style={{ flex: '2 1 520px' }}>
            <h2 className="h2 h2-sm" style={{ marginBottom: 28 }}>How can we help?</h2>
            <ContactForm />
          </Reveal>
          <Reveal as="aside" variant="right" stagger style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 24 }} delay={200}>
            <div className="card info-list">
              <div>
                <p className="card-label">Email</p>
                <p><a href={site.emailHref} style={{ fontWeight: 700 }}>{site.email}</a></p>
              </div>
              <div>
                <p className="card-label">Call us</p>
                <p>
                  <a href={site.phoneHref} style={{ display: 'inline-flex', gap: 10, alignItems: 'center', fontWeight: 700 }}>
                    <PhoneIcon /> {site.phoneDisplay}
                  </a>
                </p>
              </div>
              <div>
                <p className="card-label">Registered address</p>
                <p>{site.address}</p>
              </div>
              <div>
                <p className="card-label">Hours</p>
                <p>{site.hours}</p>
              </div>
            </div>
            <div className="card">
              <p className="card-label">What happens next</p>
              <ol className="steps">
                <li>An ACENEURONS engineer reads your message and replies within {site.responseTime}.</li>
                <li>A short call to understand your problem, current state and constraints.</li>
                <li>A clear proposal: approach, team, engagement model and timeline.</li>
              </ol>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
