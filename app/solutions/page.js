import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { solutions, industries } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import Reveal from '@/components/Reveal';

export const metadata = pageMetadata('solutions');

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('solutions')} />
      <PageHero
        eyebrow="Solutions"
        title="Data problems we solve."
        lead="We start from the business problem, then bring together the engineering, platforms and people needed to solve it."
      />
      <section className="section">
        <Reveal variant="flip" stagger className="container grid-auto-lg">
          {solutions.map((s, i) => (
            <article key={s.title} className="card card-top tilt" style={{ borderTopColor: ['#065f46', '#047857', '#10b981', '#fbbf24', '#065f46'][i] }}>
              <h2 style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 800 }}>{s.title}</h2>
              <p style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 10 }}>{s.line}</p>
              <p>{s.detail}</p>
            </article>
          ))}
        </Reveal>
      </section>
      <section className="section-sm bg-mist">
        <div className="container split" style={{ alignItems: 'center' }}>
          <Reveal variant="clip">
            <p className="eyebrow">Industries</p>
            <h2 className="h2 h2-sm">Where we bring proven depth.</h2>
          </Reveal>
          <Reveal variant="zoom" stagger className="chips">
            {industries.map((i) => (
              <span key={i} className="chip chip-lg">{i}</span>
            ))}
          </Reveal>
        </div>
        <div className="container mt-36">
          <Link href="/contact" className="btn btn-primary">Discuss your data challenge</Link>
        </div>
      </section>
    </>
  );
}
