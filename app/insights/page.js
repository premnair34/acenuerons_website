import PageHero from '@/components/PageHero';
import { insights } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';

export const metadata = pageMetadata('insights');

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('insights')} />
      <PageHero
        eyebrow="Insights"
        title="Technology perspectives."
        lead="Articles, perspectives and case studies on data engineering, ETL/ELT and analytics."
      />
      <section className="section">
        <div className="container">
          <div className="grid-auto-lg">
            {insights.map((a) => (
              <article key={a.title} className="card">
                <p className="card-label">{a.tag}</p>
                <h2 style={{ margin: '0 0 12px', fontSize: 20, lineHeight: 1.35, fontWeight: 700 }}>{a.title}</h2>
                <p>Coming soon.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
