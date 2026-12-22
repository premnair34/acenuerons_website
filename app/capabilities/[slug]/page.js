import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import PracticeHeroArt, { hasPracticeArt } from '@/components/PracticeHeroArt';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd, orgRef } from '@/lib/seo';
import { practices, cta, pageUrl } from '@/lib/site';

// One detail page per practice: /capabilities/data-analytics-ai, etc.
export const dynamicParams = false;

export function generateStaticParams() {
  return practices.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return pageMetadata(slug);
}

export default async function PracticePage({ params }) {
  const { slug } = await params;
  const p = practices.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = practices.filter((x) => x.slug !== slug);

  const schema = [
    breadcrumbJsonLd(slug),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: p.title,
      serviceType: p.title,
      description: p.intro,
      url: pageUrl(`/capabilities/${p.slug}`),
      provider: orgRef(),
      areaServed: ['United States', 'Middle East', 'India'],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow={p.title}
        title={p.headline}
        lead={p.intro}
        art={hasPracticeArt(p.slug) ? <PracticeHeroArt slug={p.slug} /> : null}
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{p.whatWeDoTitle || 'What we do'}</p>
            <h2 className="h2 h2-sm" style={{ marginBottom: 32 }}>{p.promise}</h2>
          </Reveal>
          <Reveal variant="left" stagger className="def-list">
            {p.whatWeDo.map((item) => (
              <div key={item.title} className="def-row">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {p.outcomes || p.technologies || p.howWeEngage || p.roles ? (
        <section className="section bg-mist">
          <div className="container split">
            {p.outcomes ? (
              <Reveal variant="blur">
                <p className="eyebrow">Outcomes we aim for</p>
                <p className="lead" style={{ marginTop: 0 }}>{p.outcomes}</p>
              </Reveal>
            ) : null}
            {p.howWeEngage ? (
              <Reveal variant="blur">
                <p className="eyebrow">How we engage</p>
                <p className="lead" style={{ marginTop: 0 }}>{p.howWeEngage}</p>
              </Reveal>
            ) : null}
            {p.technologies ? (
              <Reveal variant="right">
                <p className="eyebrow">Technologies we work with</p>
                <p className="lead" style={{ marginTop: 0 }}>{p.technologies}</p>
              </Reveal>
            ) : null}
            {p.roles ? (
              <Reveal variant="right">
                <p className="eyebrow">Roles</p>
                <Reveal variant="zoom" stagger className="chips" delay={150}>
                  {p.roles.map((r) => (
                    <span key={r} className="chip chip-lg">{r}</span>
                  ))}
                </Reveal>
              </Reveal>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="section-sm">
        <div className="container">
          <Reveal variant="zoom">
            <Link href={cta.href} className="btn btn-primary">{p.ctaLabel}</Link>
          </Reveal>
          <Reveal className="mt-48">
            <p className="eyebrow">Other capabilities</p>
          </Reveal>
          <Reveal variant="flip" stagger className="grid-auto-lg">
            {others.map((o) => (
              <Link key={o.slug} href={`/capabilities/${o.slug}`} className="card tilt">
                <h3>{o.title}</h3>
                <p>{o.promise}</p>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
