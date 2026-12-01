/**
 * Where the practice actually works.
 *
 * One list, read by the knowledge graph, llms.txt, the human sitemap, and
 * the consulting pages. Cities are a service area, not a set of doorway
 * pages — name them here, publish them on /consulting/tampa-bay, and do
 * not clone that page once per city.
 */

export const SERVICE_REGION = 'Tampa Bay';
export const SERVICE_STATE = 'Florida';
export const SERVICE_COUNTRY = 'United States';

export const SERVICE_LOCALITIES = [
  'Tampa',
  'St. Petersburg',
  'Sarasota',
  'Palmetto',
  'Parrish',
  'Riverview',
  'Brandon',
  'Lakeland',
  'Venice',
  'North Port',
  'North River',
  'Fort Myers',
  'Naples',
] as const;

/** Dedicated consulting URLs. The index at /consulting stays the hub. */
export const CONSULTING_PAGES = [
  {
    href: '/consulting/tampa-bay',
    label: 'Tampa Bay',
    description: 'On-site across Tampa Bay, remote across the United States.',
  },
  {
    href: '/consulting/architecture',
    label: 'Architecture',
    description:
      'Solution and enterprise architecture for systems that are getting harder to change.',
  },
  {
    href: '/consulting/ai-automation',
    label: 'AI automation',
    description: 'Workflow automation and AI applied where it removes work.',
  },
  {
    href: '/consulting/accessibility',
    label: 'Accessibility',
    description:
      'WCAG 2.2 leadership, audits, and the governance that keeps a score from sliding back.',
  },
] as const;
