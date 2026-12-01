'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/Button';

/**
 * Dialog — a modal panel. Hand-built, token-pure, no Radix.
 *
 * Contract:
 *   - role="dialog", aria-modal, labelled by the title.
 *   - Focus moves to the panel on open, cycles inside it, and returns to
 *     whatever opened it.
 *   - Escape and the backdrop close. The background is `inert` and body
 *     scroll is locked.
 *   - Close is an icon button, 44px, labelled for assistive tech.
 *   - Mobile is a full-height sheet that slides up. Desktop is a centered
 *     panel, max 40rem, hairline border, no shadow, rising a few pixels.
 *   - Exit plays before unmount. Reduced motion skips both.
 *
 * Rendered through a portal on document.body so a transformed ancestor
 * cannot trap the fixed layer, and so inert on main/header/footer does not
 * freeze the dialog itself.
 *
 * Client Component.
 */

interface DialogProps {
  open: boolean;
  onClose: () => void;
  /** Stable id for aria-labelledby. Generated when omitted. */
  titleId?: string;
  kicker?: string;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Dialog({ open, onClose, titleId, kicker, title, children, footer }: DialogProps) {
  const reactId = useId();
  const labelId = titleId ?? reactId;
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const [present, setPresent] = useState(open);
  const [trackedOpen, setTrackedOpen] = useState(open);

  // Keep the panel mounted for the exit. Adjusting here, rather than in an
  // effect, is the render-time response to `open` changing.
  if (open !== trackedOpen) {
    setTrackedOpen(open);
    if (open) setPresent(true);
    else if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setPresent(false);
    }
  }

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Fallback unmount when the exit animation does not report animationend.
  useEffect(() => {
    if (open || !present) return;
    const id = window.setTimeout(() => setPresent(false), 450);
    return () => window.clearTimeout(id);
  }, [open, present]);

  useEffect(() => {
    if (!present) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    body.style.overflow = 'hidden';

    // Page chrome only. The dialog has its own <header> and <footer>; a
    // blanket query marks the close control and the footer action inert,
    // so the visible button no longer receives the click.
    const background = Array.from(
      document.querySelectorAll('body > header, body > main, body > footer'),
    );
    background.forEach((el) => el.setAttribute('inert', ''));

    const panel = panelRef.current;
    panel?.focus();

    function focusables(): HTMLElement[] {
      const root = panelRef.current;
      if (!root) return [];
      return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.tabIndex !== -1 && !el.hasAttribute('disabled') && !el.closest('[inert]'),
      );
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      body.style.overflow = prevOverflow;
      background.forEach((el) => el.removeAttribute('inert'));
      previouslyFocused?.focus();
    };
  }, [present]);

  if (!present || typeof document === 'undefined') return null;

  return createPortal(
    <div className="dialog-root" data-state={open ? 'open' : 'closing'}>
      <button
        type="button"
        className="dialog-backdrop"
        aria-label="Close dialog"
        tabIndex={-1}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className="dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId}
        tabIndex={-1}
        onAnimationEnd={(event) => {
          if (event.target !== event.currentTarget || open) return;
          setPresent(false);
        }}
      >
        <header className="dialog-panel-header">
          <div className="dialog-panel-heading">
            {kicker && (
              <span
                className="type-mono-label nums-tabular"
                style={{ color: 'var(--color-text-muted)', display: 'block' }}
              >
                {kicker}
              </span>
            )}
            <h2
              id={labelId}
              className="type-h2"
              style={{ margin: kicker ? 'var(--space-2) 0 0' : 0 }}
            >
              {title}
            </h2>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="dialog-close"
            aria-label="Close"
            onClick={onClose}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path
                d="M3.5 3.5 L12.5 12.5 M12.5 3.5 L3.5 12.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </Button>
        </header>

        <div className="dialog-panel-body">{children}</div>

        {footer && <footer className="dialog-panel-footer">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}
