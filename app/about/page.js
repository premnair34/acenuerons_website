import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { principles, site, cta } from '@/lib/site';

export const metadata = pageMetadata('about');

// Per the brief: no leadership section at launch, and no founding year anywhere.
export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('about')} />
      <PageHero
        eyebrow="About"
        title="Engineers solving complex technology problems."
        lead="A technology engineering and consulting company. Advanced Cognitive Excellence."
      />
      <section className="section">
        <div className="container split">
          <Reveal variant="clip">
            <p className="eyebrow">Our story</p>
            <h2 className="h2">Practitioners who have been there and done that.</h2>
          </Reveal>
          <Reveal variant="blur" delay={150}>
            <p className="lead" style={{ marginTop: 0 }}>
              ACENEURONS was founded by practitioners with more than two decades of hands-on experience in data,
              analytics and AI: databases and data warehouses, enterprise information management, data lakes, modern
              platforms, BI and governed AI.
            </p>
            <p className="body">
              Our strength is real-time execution. We have been there and done that, and we approach every engagement
              from the end user&apos;s and client&apos;s perspective, addressing the pain points they state and the ones
              they have not yet voiced. From our headquarters in Ahmedabad, we serve organizations across {site.regions}.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="container">
          <Reveal variant="clip">
            <p className="eyebrow">What guides us</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>Four principles.</h2>
          </Reveal>
          <Reveal variant="flip" stagger className="grid-auto">
            {principles.map((p) => (
              <div key={p.title} className="card tilt">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="section-sm">
        <div className="container split" style={{ alignItems: 'center' }}>
          <Reveal variant="left">
            <p className="eyebrow">Where we operate</p>
            <h2 className="h2 h2-sm">Headquartered in Ahmedabad, India.</h2>
            <p className="lead">Serving clients across {site.regions}.</p>
          </Reveal>
          <Reveal variant="zoom" stagger className="chips">
            <span className="chip chip-lg">USA</span>
            <span className="chip chip-lg">Middle East</span>
            <span className="chip chip-lg">India</span>
          </Reveal>
        </div>
        <div className="container mt-36">
          <Reveal variant="zoom">
            <Link href={cta.href} className="btn btn-primary">{cta.label}</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
