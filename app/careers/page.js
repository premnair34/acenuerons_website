import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { site, talentRoles } from '@/lib/site';

export const metadata = pageMetadata('careers');

// TODO: add real openings here: { title, location, summary, datePosted: 'YYYY-MM-DD', employmentType }.
const openings = [];

// Each opening is also published as a JobPosting for Google Jobs.
const schema = [
  breadcrumbJsonLd('careers'),
  ...openings.map((job) => ({
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.summary,
    datePosted: job.datePosted,
    employmentType: job.employmentType || 'FULL_TIME',
    hiringOrganization: { '@type': 'Organization', name: site.name, sameAs: site.url },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location, addressCountry: 'IN' } },
  })),
];

export default function CareersPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Careers"
        title="Build technology that matters with engineers who care about the craft."
        lead="We hire engineers and consultants in Data, AI, Cloud, DevOps and Cybersecurity."
      />
      <section className="section">
        <div className="container split">
          <Reveal variant="blur">
            <p className="eyebrow">Working at Aceneurons</p>
            <p className="lead" style={{ marginTop: 0 }}>[What working at ACENEURONS looks like: learning, certifications, client exposure.]</p>
            <p className="eyebrow mt-36">Open roles</p>
            {openings.length === 0 ? (
              <p className="body">
                No specific roles are listed right now. Join our talent network and we will contact you when a role
                matches your skills.
              </p>
            ) : (
              <div className="grid-auto-lg">
                {openings.map((job) => (
                  <div key={job.title} className="card">
                    <p className="card-label">{job.location}</p>
                    <h3>{job.title}</h3>
                    <p>{job.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
          <Reveal variant="right">
            <p className="eyebrow">Roles we hire for</p>
            <Reveal variant="zoom" stagger className="chips" delay={250}>
              {talentRoles.map((r) => (
                <span key={r} className="chip chip-lg">{r}</span>
              ))}
            </Reveal>
          </Reveal>
        </div>
      </section>
      <section id="talent-network" className="section bg-mist">
        <div className="container split">
          <Reveal variant="clip">
            <p className="eyebrow">Talent network</p>
            <h2 className="h2">Join our talent network.</h2>
            <p className="lead">
              Tell us about your skills and experience. Please email your CV to{' '}
              <a href={site.emailHref}>{site.email}</a> with your name in the subject.
            </p>
          </Reveal>
          <Reveal variant="blur" style={{ flex: '2 1 520px' }}>
            <ContactForm variant="talent" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
