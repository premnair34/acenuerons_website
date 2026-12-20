'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav, asset, cta } from '@/lib/site';

function isActive(pathname, item) {
  if (!pathname) return false;
  const clean = pathname.replace(/\/$/, '') || '/';
  if (item.href === '/') return clean === '/';
  const prefixes = item.match || [item.href];
  return prefixes.some((p) => clean === p || clean.startsWith(`${p}/`));
}

function Chevron() {
  return (
    <svg className="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null);
  const pathname = usePathname();
  const navRef = useRef(null);

  const closeAll = () => {
    setOpen(false);
    setSub(null);
  };

  // Close dropdowns on outside click or Escape.
  useEffect(() => {
    const onDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setSub(null);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setSub(null);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Aceneurons Technologies home" onClick={closeAll}>
          <img src={asset('/logo.svg')} alt="Aceneurons Technologies" width="292" height="64" />
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#142738" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav id="site-nav" ref={navRef} className={`nav${open ? ' open' : ''}`} aria-label="Main">
          {nav.map((item) => {
            const active = isActive(pathname, item);
            if (!item.groups) {
              return (
                <Link key={item.label} href={item.href} className="nav-link" aria-current={active ? 'page' : undefined} onClick={closeAll}>
                  {item.label}
                </Link>
              );
            }
            const expanded = sub === item.label;
            const id = `menu-${item.label.toLowerCase().replace(/\s+/g, '-')}`;
            const wide = item.groups.length > 1;
            return (
              <div
                key={item.label}
                className={`nav-item has-menu${expanded ? ' expanded' : ''}`}
                onMouseLeave={() => setSub((s) => (s === item.label ? null : s))}
              >
                <button
                  type="button"
                  className={`nav-link nav-trigger${active ? ' active' : ''}`}
                  aria-expanded={expanded}
                  aria-controls={id}
                  onClick={() => setSub(expanded ? null : item.label)}
                >
                  {item.label}
                  <Chevron />
                </button>
                <div id={id} className={`dropdown${wide ? ' dropdown-wide' : ''}`}>
                  {item.groups.map((g, gi) => (
                    <div key={g.label || gi} className="dropdown-group">
                      {g.label && (
                        <Link href={g.href} className="dropdown-title" onClick={closeAll}>
                          {g.label}
                        </Link>
                      )}
                      <ul>
                        {g.items.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={closeAll}>
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          <Link href={cta.href} className="btn btn-primary btn-sm" onClick={closeAll}>
            {cta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
