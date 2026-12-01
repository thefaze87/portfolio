import type { Metadata } from 'next';
import { ConsultingLanding } from '@/components/marketing/ConsultingLanding';
import { buildMetadata } from '@/lib/seo';

const DESCRIPTION =
  'WCAG 2.2 accessibility leadership for teams in Tampa Bay and across the United States. Audits, remediation, and the governance that keeps a score from sliding back.';

export const metadata: Metadata = buildMetadata({
  title: 'WCAG 2.2 accessibility',
  description: DESCRIPTION,
  path: '/consulting/accessibility',
});

export default function AccessibilityConsultingPage() {
  return (
    <ConsultingLanding
      path="/consulting/accessibility"
      id="accessibility"
      label="ACCESSIBILITY"
      title="WCAG 2.2, treated as engineering."
      titleMaxCh={24}
      serviceName="WCAG 2.2 accessibility leadership"
      description={DESCRIPTION}
      answer="Accessibility is a property of the system, not a checklist run the week before launch. I lead WCAG 2.2 work the same way I lead architecture: a score you can measure, a backlog of real defects, and a way to keep the score from sliding back. I am based in Palmetto, Florida, on-site across Tampa Bay, and I do this with teams across the United States."
      sections={[
        {
          id: 'accessibility-record',
          heading: 'The scores, on the record.',
          paragraphs: [
            'At Oxlos, Inc. (Life Surge) I led WCAG 2.2 work that moved website compliance from 60% to 94–100%, delivered ahead of schedule and under budget. I also architected an enterprise governance platform for automated audits, remediation tracking, and reporting, so the score has an owner after the project ends.',
            'At Publix, third-party WCAG and ADA scores on customer-facing web and mobile platforms moved from 70% to 90%. At Scorpion, accessibility was part of modernizing the legacy React and Angular applications, not a separate program bolted on at the end.',
          ],
        },
        {
          id: 'accessibility-how',
          heading: 'How an engagement runs.',
          paragraphs: [
            'An audit without a remediation path is a PDF. The useful version names the failures, the order to fix them, who owns each one, and how you will know the fix held. Governance is the part most programs skip: a repeating audit, a place the defects live, and a report someone outside engineering can read.',
            'I will also tell you when the problem is the design system or the component, not the page. Fixing one template is cheaper than annotating forty pages that all use it. That is the architecture half of accessibility, and it is why this sits next to the rest of the practice instead of in a separate shop.',
          ],
        },
        {
          id: 'accessibility-fit',
          heading: 'Who this is for.',
          paragraphs: [
            'A team that already knows the score is short and wants it moved, with a date. A public site, a product used by customers, or an internal platform that has to meet a policy. A company that fixed accessibility once and watched it decay because nothing owned it afterward.',
            'It is a poor fit if you want a certificate and no change to the interface. The score moves because the product changes. I am not interested in the version of this work that is a report nobody acts on.',
          ],
        },
      ]}
      faqs={[
        {
          question: 'Is this an audit or a rebuild?',
          answer:
            'It starts as a measured audit and a remediation sequence. Some of that is content and templates. Some of it is the component or the design system, which is cheaper than repairing every page by hand. A rebuild is the recommendation only when the current UI cannot carry the fixes.',
        },
        {
          question: 'Which standard?',
          answer:
            'WCAG 2.2, at AA, which is the level I have used on the published score changes. AAA where it does not fight the product. The governance platform is what keeps a one-time audit from being the end of the program.',
        },
        {
          question: 'Can you do this remotely?',
          answer:
            'Yes. Audits, remediation tracking, and design review are remote by default. I am based in Palmetto and I am on-site across Tampa Bay when a working session with the team is the faster path. Clients outside Florida are the normal case.',
        },
      ]}
      related={[
        { href: '/experience', label: 'Oxlos and the earlier accessibility work' },
        { href: '/consulting/architecture', label: 'Solution and enterprise architecture' },
        { href: '/consulting/tampa-bay', label: 'Tampa Bay and remote availability' },
        { href: '/projects', label: 'Systems I was hired to build' },
        { href: '/consulting', label: 'Both consulting paths' },
      ]}
    />
  );
}
