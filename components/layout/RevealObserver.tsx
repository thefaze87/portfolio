'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * RevealObserver — arms `.reveal` bands that are still below the fold.
 *
 * The stylesheet never hides content on its own. This island adds
 * `reveal-arm` only to bands the reader has not reached, then `is-revealed`
 * as each one enters, which is what the CSS transition listens for.
 * Reduced motion and a script that never runs both leave the page as painted.
 *
 * Re-runs on navigation because the root layout does not remount.
 *
 * Client Component. Renders nothing.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const pending: HTMLElement[] = [];

    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      const onScreen = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
      if (onScreen) continue;
      node.classList.add('reveal-arm');
      pending.push(node);
    }

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target;
          node.classList.add('is-revealed');
          observer.unobserve(node);
          // Opacity and transform finish together. The first event is enough;
          // waiting on a named property drops the listener when the other
          // property reports first.
          node.addEventListener('transitionend', (event) => {
            if (event.target !== node) return;
            node.classList.remove('reveal-arm', 'is-revealed');
          });
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );

    pending.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
