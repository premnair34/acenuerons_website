'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Reveal from './Reveal';
import { cta } from '@/lib/site';

// Client-facing call to action above the footer. Hidden on Careers, where the only
// action is sending a profile.
export default function FooterCta() {
  const path = usePathname() || '';
  if (path.replace(/\/+$/, '').endsWith('/careers')) return null;
  return (
    <section className="cta-band" aria-labelledby="cta-heading">
      <div className="container cta-inner">
        <Reveal variant="clip" style={{ flex: '1 1 520px', minWidth: 0 }}>
          <h2 id="cta-heading">Let&apos;s solve your next technology challenge.</h2>
          <p>Talk to engineers who understand the problem.</p>
        </Reveal>
        <Reveal variant="zoom" delay={300}>
          <Link href={cta.href} className="btn btn-gold">{cta.label}</Link>
        </Reveal>
      </div>
    </section>
  );
}
