'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { CompetencyArticle, type Competency } from '@/components/marketing/CompetencyArticle';

/**
 * CompetencyGrid — the interactive half of the experience competency strip.
 *
 * Each cell is a button. Activating it opens a dialog with the practice,
 * how an engagement uses it, and one proof point. The dialog owns the
 * page's accent button while it is open; the grid itself stays unpainted.
 *
 * Client Component. The section shell around it stays a Server Component.
 */

export function CompetencyGrid({ items }: { items: readonly Competency[] }) {
  const [active, setActive] = useState<number | null>(null);
  const item = active === null ? undefined : items[active];

  return (
    <>
      <ul
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          columnGap: 'var(--space-5)',
        }}
      >
        {items.map((entry, i) => (
          <li key={entry.title}>
            <button
              type="button"
              className="competency-trigger"
              aria-haspopup="dialog"
              onClick={() => setActive(i)}
            >
              <span
                className="type-mono-label nums-tabular"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="type-h3 competency-title" style={{ color: 'var(--color-text)' }}>
                {entry.title}
              </span>
              <span className="type-mono-label competency-read">Read</span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog
        open={item !== undefined}
        onClose={() => setActive(null)}
        kicker={active === null ? undefined : String(active + 1).padStart(2, '0')}
        title={item?.title ?? ''}
        footer={
          <Button href="/contact" variant="primary" fullWidth>
            Let&apos;s talk →
          </Button>
        }
      >
        {item && <CompetencyArticle item={item} />}
      </Dialog>
    </>
  );
}
