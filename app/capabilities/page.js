import Link from 'next/link';
import PageHero from '@/components/PageHero';
import PracticeList from '@/components/PracticeList';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { cta, howWeWork, ecosystem } from '@/lib/site';

export const metadata = pageMetadata('capabilities');

export default function CapabilitiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('capabilities')} />
      <PageHero
        eyebrow="Capabilities"
        title="Four practices, one engineering team."
        lead="Data Analytics & AI, Cloud Engineering & Modernization, Cybersecurity and Engineering Talent, delivered by the same engineers who design, build and run what they recommend."
      />
      <section className="section">
        <div className="container">
          <PracticeList />
        </div>
      </section>
      <section className="section bg-mist">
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
      <section className="section-sm">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Technology ecosystem</p>
            <h2 className="h2 h2-sm" style={{ marginBottom: 36 }}>Platforms we engineer on.</h2>
          </Reveal>
          <Reveal stagger className="grid-auto eco" style={{ gap: 28 }}>
            {ecosystem.map((e) => (
              <div key={e.group}>
                <p className="card-label">{e.group}</p>
                <p>{e.items}</p>
              </div>
            ))}
          </Reveal>
          <Reveal variant="zoom" className="mt-48">
            <Link href={cta.href} className="btn btn-primary">{cta.label}</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
