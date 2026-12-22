import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import SolutionArt from '@/components/SolutionArt';
import { pageMetadata, breadcrumbJsonLd, serviceListJsonLd } from '@/lib/seo';
import { solutions, practices, cta, pageUrl } from '@/lib/site';

export const metadata = pageMetadata('solutions');

const practiceHref = (name) => {
  const p = practices.find((x) => x.title === name);
  return p ? `/capabilities/${p.slug}` : '/capabilities';
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd('solutions'),
          serviceListJsonLd(
            'ACENEURONS solutions',
            solutions.map((s) => ({ name: s.title, description: s.line, url: `${pageUrl('/solutions')}#${s.id}` })),
          ),
        ]}
      />
      <PageHero
        eyebrow="Solutions"
        title="Start with the problem. We bring the right combination of practices."
        lead="Each solution combines our practices around the situation you are in, with a clear approach and concrete deliverables."
      />
      {solutions.map((s, i) => (
        <section key={s.id} id={s.id} className={`section${i % 2 ? ' bg-mist' : ''}`}>
          <div className="container split">
            <Reveal variant="clip">
              <h2 className="h2">{s.title}</h2>
              <p className="lead">{s.line}</p>
              <SolutionArt id={s.id} title={s.title} />
            </Reveal>
            <Reveal variant="flip" stagger className="kv card tilt" style={{ padding: 28 }}>
              <p><strong>The situation</strong>{s.situation}</p>
              <p><strong>Our approach</strong>{s.approach}</p>
              <p>
                <strong>Practices involved</strong>
                {s.practices.map((name, j) => (
                  <span key={name}>
                    {j ? ' · ' : ''}
                    <Link href={practiceHref(name)}>{name}</Link>
                  </span>
                ))}
              </p>
              <p><strong>Typical deliverables</strong>{s.deliverables}</p>
              <p><Link href={cta.href} className="btn btn-primary btn-sm" style={{ marginTop: 6 }}>{cta.label}</Link></p>
            </Reveal>
          </div>
        </section>
      ))}
    </>
  );
}
