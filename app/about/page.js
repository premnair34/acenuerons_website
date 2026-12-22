import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import PrincipleIcon from '@/components/PrincipleIcon';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd, webPageJsonLd, orgRef } from '@/lib/seo';
import { values, site, trustPoints, operatingModels, visionMission } from '@/lib/site';

export const metadata = pageMetadata('about');

// Per the brief: no leadership section at launch, and no founding year anywhere.
export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd('about'), webPageJsonLd('about', 'AboutPage', { mainEntity: orgRef() })]} />
      <PageHero
        eyebrow="About ACENEURONS"
        title="Intelligence. Engineering. Security. Delivery."
        lead="ACENEURONS is a technology engineering and transformation company focused on helping organizations navigate an increasingly intelligent, cloud-driven and security-conscious digital landscape."
      />
      <section className="section">
        <div className="container who">
          <Reveal variant="clip" className="who-head">
            <p className="eyebrow">Who we are</p>
            <h2 className="h2">Technology that is ready for what comes next.</h2>
          </Reveal>
          <Reveal variant="right" className="who-intro">
            <p className="lead">
              We bring together expertise across data, artificial intelligence, cloud engineering, cybersecurity and
              modern software delivery to help organizations build technology that is ready for what comes next.
            </p>
          </Reveal>
          <Reveal variant="fade" className="who-quote">
            <span className="who-quote-mark" aria-hidden="true">&ldquo;</span>
            <blockquote>
              <span className="eyebrow" style={{ display: 'block', marginBottom: 12 }}>Our core belief</span>
              <p>
                Technology creates the greatest value{' '}
                <em>when intelligence and engineering work together.</em>
              </p>
            </blockquote>
          </Reveal>
          <Reveal variant="blur" className="who-intro" style={{ paddingTop: 0 }}>
            <p className="body" style={{ marginTop: 0 }}>
              ACENEURONS was founded by practitioners with more than two decades of hands-on experience in data,
              analytics and AI: databases and data warehouses, enterprise information management, data lakes, modern
              platforms, BI and governed AI.
            </p>
          </Reveal>
          <Reveal variant="blur" delay={150}>
            <p className="body" style={{ marginTop: 0 }}>
              We approach every engagement from the end user&apos;s and client&apos;s perspective, addressing the pain
              points they state and the ones they have not yet voiced. From our headquarters in Ahmedabad, we serve
              organizations across {site.regions}.
            </p>
          </Reveal>
        </div>
      </section>
      <section id="vision-mission" className="section bg-mist">
        <div className="container">
          <Reveal variant="clip">
            <p className="eyebrow">Vision and mission</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>Where we are headed, and how we get there.</h2>
          </Reveal>
          <Reveal variant="up" stagger className="grid-auto-lg">
            {visionMission.map((v) => (
              <div key={v.title} className="card">
                <span className="ind-icon"><PrincipleIcon name={v.icon} size={28} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section id="values" className="section">
        <div className="container">
          <Reveal variant="clip">
            <p className="eyebrow">Our approach &amp; values</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>What guides every engagement.</h2>
          </Reveal>
          <Reveal variant="flip" stagger className="grid-auto">
            {values.map((p) => (
              <div key={p.title} className="card tilt">
                <span className="ind-icon"><PrincipleIcon name={p.icon} size={28} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section id="location" className="section bg-mist">
        <div className="container split" style={{ alignItems: 'center' }}>
          <Reveal variant="left">
            <p className="eyebrow">Where we operate</p>
            <h2 className="h2 h2-sm">Headquartered in Ahmedabad, India.</h2>
            <p className="lead">
              ACENEURONS is designed to work with organizations across geographies through distributed engineering and
              delivery models.
            </p>
          </Reveal>
          <Reveal variant="zoom" stagger className="chips">
            {operatingModels.map((m) => (
              <span key={m.label} className="chip chip-lg chip-icon"><PrincipleIcon name={m.icon} size={18} />{m.label}</span>
            ))}
          </Reveal>
        </div>
      </section>
      <section id="trust" className="section">
        <div className="container">
          <Reveal variant="clip">
            <p className="eyebrow">Why work with us</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>What sets us apart.</h2>
          </Reveal>
          <Reveal variant="up" stagger className="grid-auto">
            {trustPoints.map((t) => (
              <div key={t.title} className="card">
                <span className="ind-icon"><PrincipleIcon name={t.icon} size={28} /></span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
