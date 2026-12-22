import PageHero from '@/components/PageHero';
import CareersForm from '@/components/CareersForm';
import Reveal from '@/components/Reveal';
import PrincipleIcon from '@/components/PrincipleIcon';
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
  { title: 'Work on Meaningful Technology', desc: 'Solve real problems in data, AI, cloud and security for organizations that rely on the result.', icon: 'chip' },
  { title: 'Learn Continuously', desc: 'Pick up new technologies and sharpen your craft alongside experienced engineers.', icon: 'book' },
  { title: 'Take Ownership', desc: 'Own outcomes end to end, from the first design decision to delivery.', icon: 'target' },
  { title: 'Grow with the Company', desc: 'As ACENEURONS grows, your role, scope and impact grow with it.', icon: 'trend' },
  { title: 'Build Globally', desc: 'Work with clients and teams across industries and geographies.', icon: 'globe' },
];
const practiceAreas = ['Data & AI', 'Cloud Engineering', 'Cybersecurity', 'Engineering Talent'];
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
          <div className="wj">
            <Reveal variant="left" className="wj-side">
              <p className="eyebrow">Why join us</p>
              <h2 className="h2">Why Join ACENEURONS?</h2>
              <p className="lead">Join a team of engineers who take ownership of the problems they solve and keep learning as the technology moves.</p>
              <div className="btn-duo mt-24">
                <a href="#talent-network" className="btn btn-primary">Send your CV</a>
                <a href={site.careersEmailHref} className="btn btn-outline">{site.careersEmail}</a>
              </div>
              <div className="wj-panel">
                <p className="wj-panel-label">What you will work on</p>
                <div className="wj-tags">
                  {practiceAreas.map((a) => (
                    <span key={a}>{a}</span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal variant="up" stagger as="ul" className="wj-list">
              {whyJoin.map((w) => (
                <li key={w.title}>
                  <span className="wj-icon"><PrincipleIcon name={w.icon} size={22} /></span>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.desc}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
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
              Tell us about your skills and experience and upload your CV. You can also email it to{' '}
              <a href={site.careersEmailHref}>{site.careersEmail}</a> with your name in the subject.
            </p>
          </Reveal>
          <Reveal variant="blur" style={{ flex: '2 1 520px' }}>
            <CareersForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
