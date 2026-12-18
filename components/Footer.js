import Link from 'next/link';
import { footerNav, legalNav, site } from '@/lib/site';
import PhoneButton from './PhoneButton';
import Reveal from './Reveal';

export default function Footer() {
  return (
    <footer>
      <section className="cta-band" aria-labelledby="cta-heading">
        <div className="container cta-inner">
          <Reveal variant="clip" style={{ flex: '1 1 520px', minWidth: 0 }}>
            <h2 id="cta-heading">Let&apos;s Solve Your Next Technology Challenge</h2>
            <p>Talk to data engineers who understand the problem.</p>
          </Reveal>
          <Reveal variant="zoom" delay={300}>
            <PhoneButton variant="gold" />
          </Reveal>
        </div>
      </section>
      <div className="site-footer">
        <div className="container footer-inner">
          <nav className="footer-nav" aria-label="Footer">
            {footerNav.map((item) => (
              <Link key={item.href + item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="container footer-inner footer-legal">
          <span>
            © {new Date().getFullYear()} {site.name} · {site.tagline}
          </span>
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
