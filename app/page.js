import Link from 'next/link';
import PracticeList from '@/components/PracticeList';
import HeroPractices from '@/components/HeroPractices';
import PrincipleIcon from '@/components/PrincipleIcon';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import {
  cta, whoWeAre, principles, solutions, industries, engagementModels, talentRoles, howWeWork, ecosystem, ecosystemIntro, insights, caseStudy,
} from '@/lib/site';

export const metadata = pageMetadata('home');

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('home')} />

      {/* 2.1 Hero: headline lines rise in on load, diagram zooms in */}
      <section className="hero">
        <div className="container hero-split">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-bar hero-fade">Advanced Cognitive Excellence</p>
            <h1 className="h1">
              <span className="hero-line">Intelligence.</span>
              <span className="hero-line">Engineering.</span>
              <span className="hero-line accent">Security. Delivery.</span>
            </h1>
            <p className="lead hero-fade">
                ACENEURONS helps organizations turn data into intelligence, modernize technology platforms, strengthen
                digital security and access specialized engineering talent to build and deliver with confidence.
              </p>
            <div className="btn-row hero-fade-2">
                <Link href={cta.href} className="btn btn-primary">{cta.label}</Link>
                <Link href="/capabilities" className="btn btn-outline">Explore Our Capabilities</Link>
              </div>
          </div>
          <div className="hero-art">
            <HeroPractices />
          </div>
        </div>
      </section>

      {/* 2.2 Who we are (editorial layout) */}
      <section id="who-we-are" className="section bg-mist">
        <div className="container who">
          <Reveal variant="clip" className="who-head">
            <p className="eyebrow">Who we are</p>
            <h2 className="h2">{whoWeAre.heading}</h2>
          </Reveal>
          <Reveal variant="right" className="who-intro">
            <p className="lead">{whoWeAre.intro}</p>
          </Reveal>
          <Reveal variant="fade" className="who-quote">
            <span className="who-quote-mark" aria-hidden="true">&ldquo;</span>
            <blockquote>
              <p>
                {whoWeAre.highlight.split('. ')[0]}.{' '}
                <em>{whoWeAre.highlight.split('. ').slice(1).join('. ')}</em>
              </p>
            </blockquote>
          </Reveal>
          <Reveal variant="up" stagger className="who-principles">
            {principles.map((p) => (
              <div key={p.title} className="who-principle">
                <span className="who-principle-icon"><PrincipleIcon name={p.icon} /></span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
          <Reveal variant="left" className="who-body">
            <p className="lead">{whoWeAre.body}</p>
            <Link href="/about" className="btn btn-outline">About Us</Link>
          </Reveal>
        </div>
      </section>

      {/* 2.3 Capabilities */}
      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Capabilities</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>ONE TRUSTED PARTNER · ENGINEERING, END TO END</h2>
          </Reveal>
          <PracticeList />
        </div>
      </section>

      {/* 2.4 Solutions */}
      <section className="section bg-mist">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Solutions</p>
            <h2 className="h2" style={{ marginBottom: 48 }}>Capabilities that come together around your problem.</h2>
          </Reveal>
          <Reveal stagger className="grid-auto">
            {solutions.map((s) => (
              <Link key={s.id} href={`/solutions#${s.id}`} className="card">
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 2.5 Domains (industries) */}
      <section className="section-sm">
        <div className="container split" style={{ alignItems: 'center' }}>
          <Reveal variant="left">
            <p className="eyebrow">Domains</p>
            <h2 className="h2 h2-sm">Where we bring proven depth.</h2>
          </Reveal>
          <Reveal variant="zoom" stagger className="chips">
            {industries.map((i) => (
              <Link key={i.id} href={`/industries#${i.id}`} className="chip chip-lg">{i.name}</Link>
            ))}
            <Link href="/industries" className="chip chip-lg">and more</Link>
          </Reveal>
        </div>
      </section>

      {/* 2.6 Engineering Talent */}
      <section className="section bg-mist">
        <div className="container split">
          <Reveal variant="left">
            <p className="eyebrow">Engineering Talent</p>
            <h2 className="h2">The right expertise to move delivery forward.</h2>
            <p className="lead">
              Access specialized technology professionals across Data, AI, Cloud, DevOps, Cybersecurity and QA, aligned
              to your project requirements and delivery model.
            </p>
            <p className="body" style={{ fontWeight: 600, color: 'var(--ink)' }}>
              ACENEURONS provides both the technology expertise and the engineering talent required to execute.
            </p>
            <Link href="/capabilities/engineering-talent" className="btn btn-outline mt-24">Request talent</Link>
          </Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Reveal variant="right" stagger className="grid-2" style={{ gap: 12 }}>
              {engagementModels.map((m) => (
                <div key={m} className="model">{m}</div>
              ))}
            </Reveal>
            <Reveal variant="zoom" stagger className="chips" delay={200}>
              {talentRoles.map((r) => (
                <span key={r} className="chip">{r}</span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2.7 How we work */}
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

      {/* 2.8 Technology ecosystem: rows of product chips, no logos until partnerships are confirmed */}
      <section className="section bg-mist">
        <div className="container">
          <Reveal variant="clip">
            <h2 className="h2 eco-heading">{ecosystemIntro.heading}</h2>
            <p className="eco-sub">{ecosystemIntro.sub}</p>
          </Reveal>
          <div className="eco-rows">
            {ecosystem.map((g) => (
              <Reveal key={g.group} variant="up" className="eco-row">
                <div className="eco-group">
                  <span className="eco-icon"><PrincipleIcon name={g.icon} /></span>
                  <h3>{g.group}</h3>
                </div>
                <div>
                  {g.sets.map((set) => (
                    <div key={set.label} className="eco-set">
                      <p className="eco-label">{set.label}</p>
                      <ul className="eco-chips">
                        {set.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2.9 Case study: shown only once one is approved (lib/site.js) */}
      {caseStudy ? (
        <section className="section">
          <div className="container">
            <Reveal>
              <p className="eyebrow">{caseStudy.label || 'Case study'}</p>
              <h2 className="h2 h2-sm" style={{ marginBottom: 36 }}>{caseStudy.title}</h2>
            </Reveal>
            <Reveal stagger className="grid-auto">
              {[
                ['Problem', caseStudy.problem, '#142738'],
                ['Approach', caseStudy.approach, '#0b7b57'],
                ['Technology', caseStudy.technology, '#1dbe86'],
                ['Outcome', caseStudy.outcome, '#0b7b57'],
              ].map(([label, text, color]) => (
                <div key={label} className="card card-top" style={{ borderTopColor: color }}>
                  <p className="card-label">{label}</p>
                  <p>{text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* 2.10 Insights */}
      <section className="section">
        <div className="container">
          <Reveal style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 36 }}>
            <div>
              <p className="eyebrow">Insights</p>
              <h2 className="h2 h2-sm">Technology perspectives.</h2>
            </div>
            <Link href="/insights" style={{ fontSize: 15, fontWeight: 700, padding: '12px 0' }}>View all insights →</Link>
          </Reveal>
          <Reveal stagger className="ins-covers">
            {insights.map((a, i) => (
              <Link key={a.title} href="/insights" className="ins-cover">
                <div className={`ins-cover-top ins-cover-${i % 3}`}>
                  <span><PrincipleIcon name={a.icon} size={34} /></span>
                </div>
                <div className="ins-cover-body">
                  <p className="ins-cover-tag">{a.tag}</p>
                  <h3>{a.title}</h3>
                  <p className="ins-cover-sum">{a.summary}</p>
                  <span className="ins-cover-more">Read more <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
