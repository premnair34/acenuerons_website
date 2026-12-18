import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { principles } from '@/lib/site';

export const metadata = {
  title: 'About Us',
  description: 'ACENEURONS Technologies is a data engineering and analytics company. Advanced Cognitive Excellence.',
  alternates: { canonical: '/about' },
};

const personality = [
  { title: 'Intelligent', text: 'We understand complex technology.' },
  { title: 'Engineering-led', text: 'We actually build and implement.' },
  { title: 'Secure', text: 'We treat security as part of engineering.' },
  { title: 'Practical', text: 'We focus on business outcomes, not technology for its own sake.' },
  { title: 'Scalable', text: 'From individual engineering needs to larger transformation initiatives.' },
  { title: 'Human', text: 'Technical depth, without feeling robotic or overly corporate.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Advanced Cognitive Excellence."
        lead="ACENEURONS is a data engineering and analytics company. We understand the problem, engineer the solution, and provide the specialized people needed to deliver it."
      />
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="h2">ACE + NEURONS</h2>
            <p className="lead">
              Our name brings together excellence and the network of connections that turns signals into intelligence:
              data, connection, intelligence, action.
            </p>
            <p className="body">[Add the company story: when it was founded, who leads it, and what sets ACENEURONS apart.]</p>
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
      <section className="section bg-mist">
        <div className="container">
          <p className="eyebrow">Why Aceneurons</p>
          <h2 className="h2" style={{ marginBottom: 40 }}>How we work.</h2>
          <div className="grid-auto">
            {personality.map((p) => (
              <div key={p.title} className="card">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-sm">
        <div className="container">
          <p className="eyebrow">Leadership</p>
          <h2 className="h2 h2-sm" style={{ marginBottom: 24 }}>The team behind Aceneurons.</h2>
          <p className="body">[Add leadership names, roles, photos and short bios.]</p>
          <Link href="/careers" className="btn btn-outline mt-24">Join the team</Link>
        </div>
      </section>
    </>
  );
}
