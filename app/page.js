import Link from 'next/link';
import HeroDiagram from '@/components/HeroDiagram';
import PhoneButton from '@/components/PhoneButton';
import ServiceList from '@/components/ServiceList';
import {
  principles, supportingServices, solutions, industries, deliveryModels, talentRoles, ecosystem, insights,
} from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-bar">Advanced Cognitive Excellence</p>
            <h1 className="h1">
              Data Engineering.<br />ETL &amp; ELT.<br /><span className="accent">Data Analytics.</span>
            </h1>
            <p className="lead">
              ACENEURONS builds reliable data pipelines, modern data platforms and analytics that turn raw data into
              decisions, with the specialized data engineers to deliver them.
            </p>
            <div className="btn-row">
              <PhoneButton />
              <Link href="/services" className="btn btn-outline">Explore Our Capabilities</Link>
            </div>
          </div>
          <div className="hero-art">
            <HeroDiagram />
          </div>
        </div>
      </section>

      <section id="who-we-are" className="section bg-mist">
        <div className="container split">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="h2">A data engineering and analytics company.</h2>
            <p className="lead">
              We design pipelines, build data platforms and deliver the reporting your teams rely on, and we bring the
              specialized people needed to run them.
            </p>
            <Link href="/about" className="btn btn-outline mt-36">About Us</Link>
          </div>
          <div className="grid-2" style={{ paddingTop: 34 }}>
            {principles.map((p) => (
              <div key={p.title} className="principle">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Services Offered</p>
          <h2 className="h2">Everything your data needs, end to end.</h2>
          <p className="flow-label">SOURCES → ETL / ELT → PLATFORM → INSIGHTS</p>
          <ServiceList />
          <p className="note mt-24">Also supporting your data estate: {supportingServices.join(' · ')}</p>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <p className="eyebrow">Solutions</p>
          <h2 className="h2" style={{ marginBottom: 48 }}>Data problems we solve.</h2>
          <div className="grid-auto">
            {solutions.map((s) => (
              <Link key={s.title} href="/solutions" className="card">
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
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
      </section>

      <section className="section bg-mist">
        <div className="container split">
          <div>
            <p className="eyebrow">Data Talent</p>
            <h2 className="h2">The right expertise to move delivery forward.</h2>
            <p className="lead">
              Access specialized data professionals across data engineering, ETL/ELT development and analytics, aligned
              to your project requirements and delivery model.
            </p>
            <p className="body" style={{ fontWeight: 600, color: 'var(--ink)' }}>
              ACENEURONS provides both the data expertise and the engineering talent required to execute.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="grid-2" style={{ gap: 12 }}>
              {deliveryModels.map((m) => (
                <div key={m} className="model">{m}</div>
              ))}
            </div>
            <div className="chips">
              {talentRoles.map((r) => (
                <span key={r} className="chip">{r}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <p className="eyebrow">Technology Ecosystem</p>
          <h2 className="h2 h2-sm" style={{ marginBottom: 36 }}>Platforms we engineer on.</h2>
          <div className="grid-auto eco" style={{ gap: 28 }}>
            {ecosystem.map((e) => (
              <div key={e.group}>
                <p className="card-label">{e.group}</p>
                <p>{e.items}</p>
              </div>
            ))}
          </div>
          {/* TODO: replace with approved partner logos only. */}
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <p className="eyebrow">Case Study</p>
          <h2 className="h2 h2-sm" style={{ marginBottom: 36 }}>[Case study title]</h2>
          <div className="grid-auto">
            {[
              ['Problem', '[What the client faced]', '#065f46'],
              ['Approach', '[How we engineered it]', '#047857'],
              ['Technology', '[Platforms and tools]', '#10b981'],
              ['Outcome', '[Measured result]', '#fbbf24'],
            ].map(([label, text, color]) => (
              <div key={label} className="card card-top" style={{ borderTopColor: color }}>
                <p className="card-label">{label}</p>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 36 }}>
            <div>
              <p className="eyebrow">Insights</p>
              <h2 className="h2 h2-sm">Technology perspectives.</h2>
            </div>
            <Link href="/insights" style={{ fontSize: 15, fontWeight: 700, padding: '12px 0' }}>View all insights →</Link>
          </div>
          <div className="grid-auto-lg">
            {insights.map((a) => (
              <Link key={a.title} href="/insights" className="card">
                <p className="card-label">{a.tag}</p>
                <h3 style={{ fontSize: 20, lineHeight: 1.35 }}>{a.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
