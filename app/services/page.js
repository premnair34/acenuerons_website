import PageHero from '@/components/PageHero';
import PhoneButton from '@/components/PhoneButton';
import { services, supportingServices, ecosystem } from '@/lib/site';

export const metadata = {
  title: 'Services Offered',
  description: 'Data engineering, ETL & ELT, data analytics & BI, and specialized data talent from ACENEURONS Technologies.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services Offered"
        title="Everything your data needs, end to end."
        lead="From the first pipeline to the dashboards people use every day: Sources → ETL / ELT → Platform → Insights."
      />
      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`section${i % 2 ? ' bg-mist' : ''}`}>
          <div className="container split">
            <div>
              <p className="eyebrow">{s.number}</p>
              <h2 className="h2">{s.title}</h2>
              <p className="lead" style={{ fontWeight: 600, color: 'var(--ink)' }}>{s.line}</p>
              <p className="body">{s.summary}</p>
            </div>
            <div className="chips" style={{ paddingTop: 34 }}>
              {s.items.map((item) => (
                <span key={item} className="chip chip-lg">{item}</span>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="section-sm">
        <div className="container split">
          <div>
            <p className="eyebrow">Also supporting your data estate</p>
            <div className="chips">
              {supportingServices.map((s) => (
                <span key={s} className="chip chip-lg">{s}</span>
              ))}
            </div>
          </div>
          <div className="grid-2 eco">
            {ecosystem.slice(0, 4).map((e) => (
              <div key={e.group}>
                <p className="card-label">{e.group}</p>
                <p>{e.items}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="container mt-48">
          <PhoneButton />
        </div>
      </section>
    </>
  );
}
