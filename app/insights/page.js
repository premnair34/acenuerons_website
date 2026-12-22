import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { insights } from '@/lib/site';

export const metadata = pageMetadata('insights');

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('insights')} />
      <PageHero
        eyebrow="Insights"
        title="Technology perspectives."
        lead="How our engineers think about data and AI, cloud modernization and security engineering."
      />
      <section className="section">
        <div className="container">
          <Reveal variant="flip" stagger className="grid-auto-lg">
            {insights.map((a) => (
              <article key={a.title} className="card tilt insight-card">
                <p className="card-label">{a.tag}</p>
                <h2 style={{ margin: '0 0 12px', fontSize: 20, lineHeight: 1.35, fontWeight: 700 }}>{a.title}</h2>
                <p className="insight-summary">{a.summary}</p>
                <ul className="insight-points">
                  {a.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className="insight-by">ACENEURONS Engineering perspective</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
