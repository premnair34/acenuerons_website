import Link from 'next/link';
import { practices } from '@/lib/site';
import Reveal from './Reveal';

// The four practices as numbered rows, each linking to its detail page.
export default function PracticeList() {
  return (
    <Reveal variant="left" stagger className="service-list">
      {practices.map((p) => (
        <Link key={p.slug} href={`/capabilities/${p.slug}`} className="service-row">
          <div className="service-head">
            <span className="service-num">{p.number}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.promise}</p>
              {p.flow ? <p className="flow-cue">{p.flow}</p> : null}
            </div>
          </div>
          <div className="chips">
            {p.tags.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </Link>
      ))}
    </Reveal>
  );
}
