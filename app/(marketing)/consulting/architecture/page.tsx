import type { Metadata } from 'next';
import { ConsultingLanding } from '@/components/marketing/ConsultingLanding';
import { buildMetadata } from '@/lib/seo';

const DESCRIPTION =
  'Solution and enterprise architecture for systems that are getting harder to change. Based in Palmetto, Florida, working across Tampa Bay and remotely nationwide.';

export const metadata: Metadata = buildMetadata({
  title: 'Solution and enterprise architecture',
  description: DESCRIPTION,
  path: '/consulting/architecture',
});

export default function ArchitectureConsultingPage() {
  return (
    <ConsultingLanding
      path="/consulting/architecture"
      id="architecture"
      label="ARCHITECTURE"
      title="Solution and enterprise architecture."
      serviceName="Solution and enterprise architecture"
      description={DESCRIPTION}
      answer="I decide where the boundaries go. Which system owns which data, what the contracts between them look like, what gets built versus bought versus deleted, and which of those decisions will be expensive to reverse. I am based in Palmetto, Florida, available on-site across Tampa Bay, and I do this work remotely across the United States."
      sections={[
        {
          id: 'architecture-when',
          heading: 'When this is the right engagement.',
          paragraphs: [
            'You have a platform that works and is getting harder to change. An acquisition left you with two of everything. Teams are stepping on each other because nobody owns the contract between their systems. Someone needs a recommendation they can act on, not another diagram of the system they already have.',
            'This is not staff augmentation. If the backlog is already scoped and you need a pair of hands, I am the wrong hire. If the decision is already made and you want it validated, I am also the wrong hire.',
          ],
        },
        {
          id: 'architecture-shape',
          heading: 'What the work produces.',
          paragraphs: [
            'An architecture review names where the system is fragile, what will break next, and which fixes are worth the disruption. Platform modernization is the sequence off what you have without stopping the business: the slice that can move, and the migrations that are safe to defer. Integration work is the boundaries and the API contracts between services that were never designed to talk.',
            'Fractional technical leadership is the same judgment on a cadence: design review, decision support, and mentorship for a team that needs a senior architect and does not need a full-time one.',
          ],
        },
        {
          id: 'architecture-record',
          heading: 'The record behind it.',
          paragraphs: [
            'At Oxlos, Inc. (Life Surge) I architected BridgePoint, an enterprise CRM across ERP, billing, payments, RBAC, Microsoft Entra ID, customer management, event operations, and LMS provisioning, and defined the API contracts used to modernize legacy .NET applications.',
            'Before that: enterprise integrations at Roghnu, frontend architecture and a design system at Scorpion that cut launch time from three months to three weeks, commerce systems at Publix and Ramsey Solutions, and four years of regulated platforms at Johns Hopkins All Children’s Hospital. The independent practice, Mark Fasel, LLC, has run beside the in-house roles since 2014.',
          ],
        },
      ]}
      faqs={[
        {
          question: 'What does a solutions architect do on an engagement?',
          answer:
            'I decide where the boundaries go and which decisions will be expensive to undo. The deliverable is a recommendation you own: what to do, in what order, what it costs to defer, and what I would revisit if I were wrong.',
        },
        {
          question: 'Do you work with teams outside Florida?',
          answer:
            'Yes. I am based in Palmetto and I am on-site across Tampa Bay when that helps. Most architecture engagements run remote with teams across the United States.',
        },
        {
          question: 'How does an engagement start?',
          answer:
            'A conversation, then a scoped assessment if there is a fit. Nothing is a commitment until scope, terms, and what done looks like are in writing.',
        },
      ]}
      related={[
        { href: '/consulting', label: 'Technology and architecture advisory' },
        { href: '/consulting/tampa-bay', label: 'Tampa Bay and remote availability' },
        { href: '/consulting/accessibility', label: 'WCAG 2.2 accessibility' },
        { href: '/experience', label: 'The career record' },
        { href: '/projects', label: 'Systems I was hired to build' },
      ]}
    />
  );
}
