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
const attributes = [
  { label: 'Curious', icon: 'search' },
  { label: 'Technically strong', icon: 'gear' },
  { label: 'Collaborative', icon: 'people' },
  { label: 'Accountable', icon: 'target' },
  { label: 'Adaptable', icon: 'refresh' },
  { label: 'Customer-focused', icon: 'user' },
  { label: 'Passionate about engineering', icon: 'bulb' },
];
const roleIcons = {
  'Data Engineers': 'server',
  'AI/ML Engineers': 'chip',
  'Cloud Engineers': 'cloud',
  'DevOps and SRE Engineers': 'refresh',
  'Security Engineers': 'shield',
  'QA and Automation Engineers': 'check',
  'Software Engineers': 'code',
  'Technology Architects': 'process',
};

export default function CareersPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Careers"
        title="Build What Comes Next."
        lead="ACENEURONS is building an engineering culture where people can work across technologies, industries and challenging business problems."
      >
        <a href="#talent-network" className="btn btn-primary mt-24">Send Your Profile</a>
      </PageHero>

      <section className="section">
        <div className="container">
          <Reveal variant="clip">
            <p className="eyebrow">Why join us</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>Why Join ACENEURONS?</h2>
          </Reveal>
          <Reveal variant="up" stagger className="cr-why">
            {whyJoin.map((w) => (
              <div key={w.title} className="card">
                <span className="ind-icon"><PrincipleIcon name={w.icon} size={26} /></span>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section cr-band">
        <div className="container split" style={{ alignItems: 'center' }}>
          <Reveal variant="left">
            <p className="eyebrow">Who we look for</p>
            <h2 className="h2">Ideal Candidate Attributes</h2>
          </Reveal>
          <Reveal variant="zoom" stagger className="cr-tags">
            {attributes.map((a) => (
              <span key={a.label}><PrincipleIcon name={a.icon} size={18} />{a.label}</span>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="open-positions" className="section">
        <div className="container split">
          <Reveal variant="blur">
            <p className="eyebrow">Roles we hire for</p>
            <h2 className="h2 h2-sm">Where you could fit in.</h2>
            <p className="lead">We hire across our four practices.</p>
            {openings.length === 0 ? (
              <div className="cr-note">
                <span className="ind-icon cr-note-icon"><PrincipleIcon name="chat" size={20} /></span>
                <p>
                  <strong>No open roles are listed right now.</strong> Share your profile and we will contact you
                  when a role matches your skills.
                </p>
              </div>
            ) : (
              <div className="grid-auto-lg mt-24">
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
          <Reveal variant="up" stagger className="cr-roles">
            {talentRoles.map((r) => (
              <div key={r} className="cr-role">
                <span className="ind-icon cr-role-icon"><PrincipleIcon name={roleIcons[r] || 'code'} size={20} /></span>
                {r}
              </div>
            ))}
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
