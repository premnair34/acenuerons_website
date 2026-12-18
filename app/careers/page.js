import PageHero from '@/components/PageHero';
import { site, talentRoles } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import Reveal from '@/components/Reveal';

export const metadata = pageMetadata('careers');

// TODO: add real openings here, or connect a job board later.
const openings = [];

// When real openings are added, each one is also published as a JobPosting for Google Jobs.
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
        title="Engineer what's next with data."
        lead="Join an engineering-led team that designs pipelines, builds data platforms and delivers analytics for enterprise clients."
      />
      <section className="section">
        <div className="container split">
          <Reveal variant="blur">
            <p className="eyebrow">Open roles</p>
            <h2 className="h2 h2-sm" style={{ marginBottom: 24 }}>Current openings</h2>
            {openings.length === 0 ? (
              <p className="body">
                There are no open roles listed right now. We are always glad to hear from talented data professionals:
                send your CV to <a href={site.emailHref}>{site.email}</a>.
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
    </>
  );
}
