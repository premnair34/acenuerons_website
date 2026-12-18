'use client';

import { useEffect, useRef } from 'react';

// Animates its content into view the first time it scrolls onto the screen.
//   variant: 'up' | 'left' | 'right' | 'zoom' | 'fade'
//   stagger: animate each direct child one after another instead of all at once
//   delay:   extra delay in ms before the animation starts
// Content stays visible for visitors without JavaScript or who prefer reduced motion (see globals.css).
export default function Reveal({ as: Tag = 'div', variant = 'up', stagger = false, delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in');
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const classes = ['reveal', `reveal-${variant}`, stagger ? 'reveal-stagger' : '', className].filter(Boolean).join(' ');
  return (
    <Tag ref={ref} className={classes} style={delay ? { ...style, '--reveal-delay': `${delay}ms` } : style} {...rest}>
      {children}
    </Tag>
  );
}
