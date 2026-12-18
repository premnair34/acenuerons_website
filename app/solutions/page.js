import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { solutions, industries } from '@/lib/site';

export const metadata = {
  title: 'Solutions',
  description: 'Data platform modernization, ETL/ELT modernization, analytics and reporting, data quality and governance, and AI-ready data.',
  alternates: { canonical: '/solutions' },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Data problems we solve."
        lead="We start from the business problem, then bring together the engineering, platforms and people needed to solve it."
      />
      <section className="section">
        <div className="container grid-auto-lg">
          {solutions.map((s, i) => (
            <article key={s.title} className="card card-top" style={{ borderTopColor: ['#065f46', '#047857', '#10b981', '#fbbf24', '#065f46'][i] }}>
              <h2 style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 800 }}>{s.title}</h2>
              <p style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 10 }}>{s.line}</p>
              <p>{s.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-sm bg-mist">
        <div className="container split" style={{ alignItems: 'center' }}>
          <div>
            <p className="eyebrow">Industries</p>
            <h2 className="h2 h2-sm">Where we bring proven depth.</h2>
          </div>
          <div className="chips">
            {industries.map((i) => (
              <span key={i} className="chip chip-lg">{i}</span>
            ))}
          </div>
        </div>
        <div className="container mt-36">
          <Link href="/contact" className="btn btn-primary">Discuss your data challenge</Link>
        </div>
      </section>
    </>
  );
}
