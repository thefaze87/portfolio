import type { Metadata } from 'next';
import { ConsultingLanding } from '@/components/marketing/ConsultingLanding';
import { buildMetadata } from '@/lib/seo';

const DESCRIPTION =
  'AI automation for growing businesses in Tampa Bay and across the United States. Workflows, integrations, and AI where it removes work — not where it demos well.';

export const metadata: Metadata = buildMetadata({
  title: 'AI automation for growing businesses',
  description: DESCRIPTION,
  path: '/consulting/ai-automation',
});

export default function AiAutomationPage() {
  return (
    <ConsultingLanding
      path="/consulting/ai-automation"
      id="ai-automation"
      label="AI AUTOMATION"
      title="AI automation for growing businesses."
      titleMaxCh={26}
      serviceName="AI automation for growing businesses"
      description={DESCRIPTION}
      answer="Your team is retyping the same information into three systems. Quotes take two days because someone has to chase them. Scheduling is a phone tree. That is not a technology problem you should have to think about. I remove that work, with software and with AI only where it saves hours. I am based in Palmetto, Florida, on-site across Tampa Bay, and I do this remotely across the United States."
      sections={[
        {
          id: 'automation-where',
          heading: 'Where AI belongs.',
          paragraphs: [
            'A model is useful at a decision point someone already understands: summarizing a call, drafting a follow-up, reading a pile of documents, sorting intake. It is a distraction when the underlying workflow is still a mess. Automating a process nobody has examined produces bad output faster.',
            'The sequence is the workflow first, then the integration so information is entered once, then the model. Build versus buy is part of the recommendation. So is the list of things I would not automate.',
          ],
        },
        {
          id: 'automation-who',
          heading: 'Who this is for.',
          paragraphs: [
            'Owner-led businesses that are spending real money on work software should be doing. Trades and home services, restaurants, medical and dental offices, spas, agencies, and professional services. The common shape is a small team, several tools that do not talk, and an owner who can feel the waste.',
            'It is also for a company that already has engineers and wants a strategy before the board asks where AI went. That is the advisory path: evaluation criteria, a sequence that compounds, and a clear no.',
          ],
        },
        {
          id: 'automation-record',
          heading: 'What changed when the manual work went away.',
          paragraphs: [
            'At Oxlos, data-driven platforms automated event and landing-page updates and cut manual effort by up to 70% across departments. The same pattern shows up in a smaller business: one intake, one record, and a follow-up that does not depend on someone remembering.',
            'I introduce the operating habits with the software. Scrum and a real sprint cadence at Oxlos cut the backlog by 50% and improved release efficiency by 50%. A tool without a way of working just moves the pile.',
          ],
        },
      ]}
      faqs={[
        {
          question: 'Will you add AI to the tools we already have?',
          answer:
            'Only after the workflow is worth automating. If the current process is the problem, a model on top of it makes the problem faster. I will say that before I will sell you a bot.',
        },
        {
          question: 'Do you work with businesses in Tampa Bay?',
          answer:
            'Yes. I am based in Palmetto and work on-site across Tampa Bay, and remotely with businesses anywhere in the United States. Local presence helps at the start. It is not a requirement.',
        },
        {
          question: 'How fast does this move?',
          answer:
            'The manual work in a small business is often removable in weeks, not quarters, once the workflow is understood. An enterprise platform is a longer sequence. The first conversation is where I tell you which one you have.',
        },
      ]}
      related={[
        { href: '/consulting', label: 'AI automation and architecture advisory' },
        { href: '/consulting/architecture', label: 'Solution and enterprise architecture' },
        { href: '/consulting/tampa-bay', label: 'Tampa Bay and remote availability' },
        { href: '/products', label: 'Products I am building' },
        { href: '/writing', label: 'Writing on architecture and AI' },
      ]}
    />
  );
}
