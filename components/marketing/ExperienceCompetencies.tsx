import { Section } from '@/components/layout/Section';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { CompetencyGrid } from '@/components/marketing/CompetencyGrid';
import type { Competency } from '@/components/marketing/CompetencyArticle';
import competenciesData from '@/content/experience/competencies.json';

/**
 * ExperienceCompetencies — EXP.01. The strip under the hero.
 *
 * Six practices, three columns from the lg breakpoint up, each label held
 * to one line. A heading names the section. Each cell opens a dialog; the
 * grid itself is not a second accent on the page.
 *
 * Server Component. Interactivity lives in CompetencyGrid.
 */

const ITEMS = competenciesData.items as readonly Competency[];

export function ExperienceCompetencies() {
  return (
    <Section labelledBy="experience-competencies">
      <SectionHeader
        id="experience-competencies"
        label="EXP.01"
        title="Where the work concentrates."
        titleMaxCh={26}
        leadMaxCh={62}
        lead="Six practices. Open any one for what it covers, how an engagement uses it, and the proof already on the record."
      />

      <div style={{ marginTop: 'var(--space-8)' }}>
        <CompetencyGrid items={ITEMS} />
      </div>
    </Section>
  );
}
