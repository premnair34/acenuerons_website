import Link from 'next/link';
import { services } from '@/lib/site';
import Reveal from './Reveal';

export default function ServiceList({ linkBase = '/services' }) {
  return (
    <Reveal variant="left" stagger className="service-list">
      {services.map((s) => (
        <Link key={s.id} href={`${linkBase}#${s.id}`} className="service-row">
          <div className="service-head">
            <span className="service-num">{s.number}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.line}</p>
            </div>
          </div>
          <div className="chips">
            {s.items.map((item) => (
              <span key={item} className="chip">{item}</span>
            ))}
          </div>
        </Link>
      ))}
    </Reveal>
  );
}
