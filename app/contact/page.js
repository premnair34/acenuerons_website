import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { PhoneIcon } from '@/components/PhoneButton';
import { site } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import Reveal from '@/components/Reveal';

export const metadata = pageMetadata('contact');

const schema = [
  breadcrumbJsonLd('contact'),
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact ACENEURONS Technologies',
    url: `${site.url}/contact/`,
    mainEntity: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: site.phoneHref.replace('tel:', ''), areaServed: 'IN', availableLanguage: 'English' },
    },
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Contact Us"
        title="Talk to our data engineers."
        lead="Tell us about your data, your platform and what you need. A data engineer, not a sales script, will get back to you."
      />
      <section className="section">
        <div className="container split">
          <Reveal variant="blur" style={{ flex: '2 1 520px' }}>
            <h2 className="h2 h2-sm" style={{ marginBottom: 28 }}>Send us a message</h2>
            <ContactForm />
          </Reveal>
          <Reveal as="aside" variant="right" stagger style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 24 }} delay={200}>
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
          </Reveal>
        </div>
      </section>
    </>
  );
}
