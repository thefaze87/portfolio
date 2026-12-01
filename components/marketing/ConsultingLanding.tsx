import Link from 'next/link';
import { ContactForm } from '@/app/(marketing)/contact/_components/ContactForm';
import { Section } from '@/components/layout/Section';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { faqSchema, jsonLd, localServiceSchema } from '@/lib/schema';

/**
 * ConsultingLanding — the shell for a service or service-area page.
 *
 * Each page owns its H1, an answer in the first paragraph, a few sections
 * of real prose, visible FAQs, related links, and the same contact form as
 * /contact. The form's submit is the one orange control on the page.
 *
 * Server Component. ContactForm is the client island.
 */

export interface LandingSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
}

export interface LandingFaq {
  question: string;
  answer: string;
}

interface ConsultingLandingProps {
  path: string;
  /** Stable id prefix, no spaces. Used for heading anchors. */
  id: string;
  label: string;
  title: string;
  titleMaxCh?: number;
  serviceName: string;
  /** Meta description and the Service node's description. Also the answer. */
  description: string;
  answer: string;
  sections: readonly LandingSection[];
  faqs: readonly LandingFaq[];
  related: readonly { href: string; label: string }[];
}

export function ConsultingLanding({
  path,
  id,
  label,
  title,
  titleMaxCh = 28,
  serviceName,
  description,
  answer,
  sections,
  faqs,
  related,
}: ConsultingLandingProps) {
  const headingId = `${id}-heading`;

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            localServiceSchema({
              name: serviceName,
              description,
              path,
            }),
            faqSchema(faqs),
          ]),
        }}
      />

      <Section divider={false} labelledBy={headingId}>
        <SectionHeader
          id={headingId}
          label={label}
          as="h1"
          size="display-lg"
          title={title}
          titleMaxCh={titleMaxCh}
          leadMaxCh={68}
          lead={
            <p className="type-body-lg" style={{ color: 'var(--color-text)' }}>
              {answer}
            </p>
          }
        />
      </Section>

      {sections.map((section) => (
        <Section key={section.id} labelledBy={section.id}>
          <h2 id={section.id} className="type-display-md" style={{ maxWidth: '28ch' }}>
            {section.heading}
          </h2>
          <div
            className="flex flex-col"
            style={{ marginTop: 'var(--space-6)', gap: 'var(--space-5)', maxWidth: '68ch' }}
          >
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="type-body-lg"
                style={{ margin: 0, color: 'var(--color-text-muted)' }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Section>
      ))}

      <Section labelledBy={`${id}-faq`}>
        <h2 id={`${id}-faq`} className="type-display-md" style={{ maxWidth: '24ch' }}>
          Questions worth answering first.
        </h2>
        <dl style={{ margin: 0, marginTop: 'var(--space-8)' }}>
          {faqs.map((item) => (
            <div
              key={item.question}
              className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr]"
              style={{
                gap: 'var(--space-4) var(--space-7)',
                paddingBlock: 'var(--space-6)',
                borderTop: 'var(--stroke-hairline) solid var(--color-border)',
              }}
            >
              <dt className="type-h3" style={{ maxWidth: '32ch' }}>
                {item.question}
              </dt>
              <dd
                className="type-body-lg"
                style={{ margin: 0, color: 'var(--color-text-muted)', maxWidth: '64ch' }}
              >
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy={`${id}-related`}>
        <h2 id={`${id}-related`} className="type-h2">
          Elsewhere on the site
        </h2>
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            marginTop: 'var(--space-6)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {related.map((link) => (
            <li
              key={link.href}
              style={{
                paddingBlock: 'var(--space-4)',
                borderTop: 'var(--stroke-hairline) solid var(--color-border)',
              }}
            >
              <Link href={link.href} className="cta-text type-body">
                {link.label} →
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy={`${id}-talk`}>
        <SectionHeader
          id={`${id}-talk`}
          title="Tell me the problem."
          titleMaxCh={22}
          leadMaxCh={58}
          lead="The same form as Let's Talk. I read every message and reply within two business days. If I am not the right person, I will say so."
        />
        <div style={{ marginTop: 'var(--space-8)', maxWidth: '40rem' }}>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
