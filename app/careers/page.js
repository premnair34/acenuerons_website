import PageHero from '@/components/PageHero';
import { site, talentRoles } from '@/lib/site';

export const metadata = {
  title: 'Careers',
  description: 'Build data platforms, pipelines and analytics with ACENEURONS Technologies, an engineering-led data company.',
  alternates: { canonical: '/careers' },
};

// TODO: add real openings here, or connect a job board later.
const openings = [];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Engineer what's next with data."
        lead="Join an engineering-led team that designs pipelines, builds data platforms and delivers analytics for enterprise clients."
      />
      <section className="section">
        <div className="container split">
          <div>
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
          </div>
          <div>
            <p className="eyebrow">Roles we hire for</p>
            <div className="chips">
              {talentRoles.map((r) => (
                <span key={r} className="chip chip-lg">{r}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
