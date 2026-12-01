import type { Metadata } from 'next';
import Link from 'next/link';
import { ExperienceHero } from '@/components/marketing/ExperienceHero';
import { ExperienceCompetencies } from '@/components/marketing/ExperienceCompetencies';
import { ExperienceProgression } from '@/components/marketing/ExperienceProgression';
import { ExperienceCareer } from '@/components/marketing/ExperienceCareer';
import { ExperienceCredentials } from '@/components/marketing/ExperienceCredentials';
import { ExperiencePrinciples } from '@/components/marketing/ExperiencePrinciples';
import { ExperienceLinks } from '@/components/marketing/ExperienceLinks';
import { Section } from '@/components/layout/Section';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Button } from '@/components/ui/Button';
import { buildMetadata } from '@/lib/seo';
import { collectionPageSchema, employmentItemList, jsonLd } from '@/lib/schema';
import careerData from '@/content/experience/career.json';

export const metadata: Metadata = buildMetadata({
  title: 'Experience',
  description:
    '20+ years designing software, systems, and digital products. Solutions architect at Oxlos, Inc. in Palmetto, Florida, across healthcare, retail, media, and enterprise platforms.',
  path: '/experience',
});

/**
 * Experience — the career record. One half of a deliberate pair:
 *
 *   Experience = what was accomplished professionally over 20+ years.
 *   Projects   = what gets architected and shipped independently.
 *
 * They answer different questions for different readers and are kept separate
 * on purpose. This page is the credibility that makes /projects read as the
 * output of two decades rather than as side projects.
 *
 * Composition: hero positioning → competencies (EXP.01) → the progression arc
 * (EXP.02, the visual trajectory) → the career as case studies (EXP.03, the
 * depth) → principles → a bridge to /projects → closing CTA.
 *
 * EXP.00 owns the page's only <h1>; every section below is an h2.
 *
 * <ExperienceRecommendations> is deliberately NOT rendered: it holds
 * placeholder quotes, and placeholder testimonials on a live page are worse
 * than none. It lives in /styleguide until real endorsements replace them.
 *
 * <SelectedWork> was removed from this page and is now SUPERSEDED, not moved:
 * /projects renders from content/projects/index.json with a three-tier
 * hierarchy, which does the same job better. SelectedWork and
 * content/experience/work.json survive only as styleguide specimens — delete
 * both once you're satisfied nothing else wants them.
 *
 * Server Component. The competency dialog is the only client island.
 */
const { roles: CAREER, parallel: PARALLEL } = careerData as {
  roles: { org: string; role: string; dates: string }[];
  parallel: { org: string; role: string; dates: string };
};

export default function ExperiencePage() {
  // The parallel consulting practice is a real, dated role — it belongs in the
  // machine-readable history even though the page renders it as a coda rather
  // than a numbered entry.
  const employment = employmentItemList([...CAREER, PARALLEL]);

  return (
    <main id="main-content">
      {/* Employment graph. Roles are embedded as OrganizationRole nodes with
       * start/end dates — the shape schema.org provides for time-bounded
       * relationships, and the reason the Person entity's `worksFor` names
       * only the current employer. Dates are derived from career.json rather
       * than restated, so the rendered timeline and the graph cannot drift. */}
      <script
        type="application/ld+json"
        // Build-time JSON from the career record. No user input.
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            collectionPageSchema({
              name: 'Professional experience of Mark Fasel',
              description:
                'Twenty years of roles across healthcare, retail, media, SaaS, and enterprise platforms, from developer to solutions architect.',
              path: '/experience',
              items: [...CAREER, PARALLEL].map((entry, i) => ({
                name: `${entry.role}, ${entry.org}`,
                node: employment[i],
              })),
            }),
          ),
        }}
      />

      <ExperienceHero />
      <ExperienceCompetencies />
      <ExperienceProgression />
      <ExperienceCareer />
      <ExperienceCredentials />
      <ExperiencePrinciples />

      {/* Bridge to /projects. The two pages are a pair; each should hand the
       * reader to the other rather than dead-ending. */}
      <Section labelledBy="experience-to-projects">
        <SectionHeader
          id="experience-to-projects"
          label="EXP.05"
          title="The other half of the record."
          titleMaxCh={22}
          leadMaxCh={60}
          lead={
            <p className="type-body-lg" style={{ color: 'var(--color-text-muted)' }}>
              Twenty years of this is what a résumé shows. What it doesn&apos;t show is what I build
              when nobody assigns it — platforms architected end to end, from domain model through
              deployment, and the{' '}
              <Link href="/products" className="prose-link">
                products I own outright
              </Link>
              .
            </p>
          }
        />
        <div
          className="flex flex-wrap"
          style={{ marginTop: 'var(--space-7)', gap: 'var(--space-5)' }}
        >
          <Button href="/projects" variant="ghost">
            See the projects →
          </Button>
          <Link href="/about" className="cta-text type-body inline-flex items-center">
            How I think about this work →
          </Link>
        </div>
      </Section>

      <ExperienceLinks />
    </main>
  );
}
