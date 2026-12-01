import Link from 'next/link';

/**
 * TalkPrompt — a text-level path to /contact.
 *
 * The page closer already owns the one orange button. This is the mid-page
 * prompt: full-strength text, accent only on hover, so it can sit in the
 * same viewport as that button without spending the accent twice.
 *
 * Server Component.
 */

interface TalkPromptProps {
  /** Lead-in before the link. Defaults to a short invitation. */
  children?: React.ReactNode;
}

export function TalkPrompt({ children }: TalkPromptProps) {
  return (
    <p className="type-body" style={{ margin: 0 }}>
      {children ?? 'If this is the work in front of you, '}
      <Link href="/contact" className="cta-text">
        Let&apos;s talk →
      </Link>
    </p>
  );
}
