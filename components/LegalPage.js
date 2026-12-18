import PageHero from './PageHero';
import Reveal from './Reveal';
import { site } from '@/lib/site';

// Shared layout for the Privacy Policy and Terms pages.
// `sections` is a list of { id, title, body } where body is JSX.
export default function LegalPage({ eyebrow, title, lead, sections }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} />
      <section className="section">
        <div className="container">
          <div className="prose">
            <p><strong>Last updated:</strong> {site.legalUpdated}</p>
            <nav aria-label="On this page" className="toc-wrap">
              <Reveal as="ul" variant="zoom" stagger className="toc">
                {sections.map((s) => (
                  <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
                ))}
              </Reveal>
            </nav>
            {sections.map((s, i) => (
              <Reveal as="section" variant="blur" key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>{i + 1}. {s.title}</h2>
                {s.body}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
