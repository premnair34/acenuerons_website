import Link from 'next/link';
import { footerNav, legalNav, site, cta } from '@/lib/site';
import Reveal from './Reveal';

export default function Footer() {
  return (
    <footer>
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
      <div className="site-footer">
        <div className="container footer-inner">
          <nav className="footer-nav" aria-label="Footer">
            {footerNav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            <a href={site.emailHref}>{site.email}</a>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <span>{site.headquarters}</span>
            {site.linkedin ? <a href={site.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a> : null}
          </div>
        </div>
        <div className="container footer-inner footer-legal">
          {/* The brief asks not to show a founding year anywhere, so no year here. */}
          <span>© {site.name} · {site.tagline}</span>
          <nav className="footer-nav" aria-label="Legal">
            {legalNav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
