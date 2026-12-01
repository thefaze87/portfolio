import type { Metadata } from 'next';
import { ConsultingLanding } from '@/components/marketing/ConsultingLanding';
import { buildMetadata } from '@/lib/seo';
import { SERVICE_LOCALITIES } from '@/lib/service-area';

const DESCRIPTION =
  'Solutions architect based in Palmetto, Florida. On-site across Tampa Bay and remote across the United States — architecture, AI strategy, and accessibility.';

export const metadata: Metadata = buildMetadata({
  title: 'Solutions architect in Tampa Bay',
  description: DESCRIPTION,
  path: '/consulting/tampa-bay',
});

const CITIES = SERVICE_LOCALITIES.join(', ');

export default function TampaBayPage() {
  return (
    <ConsultingLanding
      path="/consulting/tampa-bay"
      id="tampa-bay"
      label="TAMPA BAY"
      title="Solutions architecture in Tampa Bay."
      titleMaxCh={24}
      serviceName="Solutions architecture in Tampa Bay"
      description={DESCRIPTION}
      answer="I am based in Palmetto, Florida. I work on-site across Tampa Bay and remotely with teams anywhere in the United States. The work is solution architecture, AI strategy, platform modernization, and accessibility — the same practice, with a local presence when the work needs someone in the room."
      sections={[
        {
          id: 'tampa-bay-area',
          heading: 'The service area.',
          paragraphs: [
            `On-site means Tampa Bay and the cities around it: ${CITIES}.`,
            'Most engagements still run remote. On-site time is for the start of the work, when the useful thing is watching how a team actually operates, or for a decision that should not be made over a slide. Palmetto is home. The clients are not limited to it.',
            'National work is the normal case. A company in another state gets the same architecture. A company in Sarasota, Tampa, or St. Petersburg can also get me in the building.',
          ],
        },
        {
          id: 'tampa-bay-work',
          heading: 'What I actually do here.',
          paragraphs: [
            'The current role is solution architecture and senior full-stack engineering at Oxlos, Inc. (Life Surge), on-site in Palmetto. That is enterprise systems: a CRM across ERP, billing, payments, and identity, frontend platforms in React and Vue, and a WCAG 2.2 program that moved compliance from 60% to 94–100%.',
            'Consulting sits beside that, through Mark Fasel, LLC, and has since 2014. Advisory for organizations with systems that are getting harder to change. Automation for owner-led businesses spending money on work software should be doing. Neither is a staff-augmentation seat.',
          ],
        },
        {
          id: 'tampa-bay-proof',
          heading: 'Why the location is not the pitch.',
          paragraphs: [
            'Twenty years of the same class of mistake, in different industries: Johns Hopkins All Children’s Hospital, Publix, Ramsey Solutions, Scorpion, Roghnu, and now Oxlos. A regulated hospital and a high-volume retailer teach you which failures are expensive. That judgment travels. The zip code does not make it better.',
            'If you need someone who can be in Tampa, St. Petersburg, Sarasota, or Palmetto this month and can also run the engagement remote after that, say so in the form. If the work is entirely remote, say that too.',
          ],
        },
      ]}
      faqs={[
        {
          question: 'Do you work on-site in Tampa Bay?',
          answer:
            'Yes. I live in Palmetto and work on-site across Tampa Bay, including Tampa, St. Petersburg, Sarasota, Parrish, Riverview, Brandon, Lakeland, Venice, North Port, North River, Fort Myers, and Naples. On-site time is usually early in an engagement.',
        },
        {
          question: 'Do you only take Florida clients?',
          answer:
            'No. Most engagements are remote and run with teams across the United States. Florida is where I am, not the boundary of the practice.',
        },
        {
          question: 'What should I send first?',
          answer:
            'The problem and the outcome you need. A stack list is optional. If I am not the right person, I will say so and point you somewhere better.',
        },
      ]}
      related={[
        { href: '/consulting/architecture', label: 'Solution and enterprise architecture' },
        { href: '/consulting/ai-automation', label: 'AI automation for growing businesses' },
        { href: '/consulting/accessibility', label: 'WCAG 2.2 accessibility' },
        { href: '/experience', label: 'The career record' },
        { href: '/consulting', label: 'Both consulting paths' },
      ]}
    />
  );
}
