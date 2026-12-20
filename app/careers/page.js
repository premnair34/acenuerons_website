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

// Content from the client's careers copy (20 Dec).
const whyJoin = [
  'Work on Meaningful Technology',
  'Learn Continuously',
  'Take Ownership',
  'Grow with the Company',
  'Build Globally',
];
const attributes = [
  'Curious',
  'Technically strong',
  'Collaborative',
  'Accountable',
  'Adaptable',
  'Customer-focused',
  'Passionate about engineering',
];

export default function CareersPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Careers"
        title="Build What Comes Next."
        lead="ACENEURONS is building an engineering culture where people can work across technologies, industries and challenging business problems."
      >
        <div className="btn-duo">
          <a href="#open-positions" className="btn btn-primary">View Open Positions</a>
          <a href="#talent-network" className="btn btn-outline">Send Your Profile</a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <Reveal variant="clip">
            <p className="eyebrow">Why join us</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>Why Join ACENEURONS?</h2>
          </Reveal>
          <Reveal variant="up" stagger className="grid-auto why-join">
            {whyJoin.map((w, i) => (
              <div key={w} className="card">
                <p className="card-label">{String(i + 1).padStart(2, '0')}</p>
                <h3>{w}</h3>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container split" style={{ alignItems: 'center' }}>
          <Reveal variant="left">
            <p className="eyebrow">Who we look for</p>
            <h2 className="h2">Ideal Candidate Attributes</h2>
          </Reveal>
          <Reveal variant="zoom" stagger className="chips">
            {attributes.map((a) => (
              <span key={a} className="chip chip-lg">{a}</span>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="open-positions" className="section">
        <div className="container split">
          <Reveal variant="blur">
            <p className="eyebrow">Open positions</p>
            <h2 className="h2 h2-sm">Current openings</h2>
            {openings.length === 0 ? (
              <p className="body">
                No specific roles are listed right now. Send your profile and we will contact you when a role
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
            <h2 className="h2">Send Your Profile</h2>
            <p className="lead">
              Tell us about your skills and experience. You can also email your CV to{' '}
              <a href={site.careersEmailHref}>{site.careersEmail}</a> with your name in the subject.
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
