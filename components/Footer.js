import Link from 'next/link';
import { footerNav, legalNav, site } from '@/lib/site';
import FooterCta from './FooterCta';

export default function Footer() {
  return (
    <footer>
      <FooterCta />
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
            <span>{site.address}</span>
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
