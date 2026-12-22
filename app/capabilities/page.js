import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd, serviceListJsonLd } from '@/lib/seo';
import { practices, howWeWork, cta, pageUrl } from '@/lib/site';

export const metadata = pageMetadata('capabilities');

// Capabilities overview: one section per practice, using the content from
// section 3 of the client's brief, each linking to its detail page.
export default function CapabilitiesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd('capabilities'),
          serviceListJsonLd(
            'ACENEURONS capabilities',
            practices.map((p) => ({ name: p.title, description: p.promise, url: pageUrl(`/capabilities/${p.slug}`) })),
          ),
        ]}
      />
      <PageHero
        eyebrow="Capabilities"
        title="One trusted partner. Engineering, end to end."
        lead="ACENEURONS helps organizations turn data into intelligence, modernize technology platforms, strengthen digital security and access specialized engineering talent to build and deliver with confidence."
      />

      {/* Quick jump links to each practice */}
      <section className="section-sm" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal variant="zoom" stagger className="grid-auto">
            {practices.map((p) => (
              <a key={p.slug} href={`#${p.slug}`} className="card tilt" style={{ display: 'block', color: 'var(--ink)' }}>
                <h3>{p.title}</h3>
                <p>{p.promise}</p>
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {practices.map((p, i) => (
        <section key={p.slug} id={p.slug} className={`section${i % 2 === 0 ? '' : ' bg-mist'}`} style={{ scrollMarginTop: 90 }}>
          <div className="container">
            <div className="split">
              <Reveal variant="clip">
                <p className="eyebrow">{p.title}</p>
                <h2 className="h2">{p.headline}</h2>
                <p className="lead">{p.intro}</p>
                {p.flow ? <p className="flow-cue" style={{ marginTop: 18 }}>{p.flow}</p> : null}
                <div className="btn-pair">
                  <Link href={`/capabilities/${p.slug}`} className="btn btn-primary">Explore {p.title}</Link>
                  <Link href={cta.href} className="btn btn-outline">{p.ctaLabel}</Link>
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <p className="eyebrow">{p.whatWeDoTitle || 'What we do'}</p>
                </Reveal>
                <Reveal variant="left" stagger className="def-list compact">
                  {p.whatWeDo.map((item) => (
                    <div key={item.title} className="def-row">
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </Reveal>
                {p.technologies ? (
                  <Reveal variant="blur" className="mt-24">
                    <p className="card-label">Technologies</p>
                    <p className="body" style={{ margin: 0 }}>{p.technologies}</p>
                  </Reveal>
                ) : null}
                {p.roles ? (
                  <Reveal variant="zoom" stagger className="chips mt-24">
                    {p.roles.map((r) => (
                      <span key={r} className="chip">{r}</span>
                    ))}
                  </Reveal>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">How we work</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>From problem to measured outcome.</h2>
          </Reveal>
          <Reveal variant="flip" stagger className="steps-strip">
            {howWeWork.map((s) => (
              <div key={s.title} className="step-card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
