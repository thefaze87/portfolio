import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@/components/layout/Section';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { buildMetadata } from '@/lib/seo';
import { getAllEssays, getProducts, getProjectsIndex } from '@/lib/mdx';
import { FOOTER_NAV_LINKS, LEGAL_NAV_LINKS } from '@/lib/nav';
import { CONSULTING_PAGES } from '@/lib/service-area';

export const metadata: Metadata = buildMetadata({
  title: 'Sitemap',
  description:
    'Every public page on markfasel.dev — experience, projects, products, writing, consulting, and the XML sitemap for search engines.',
  path: '/sitemap',
});

/**
 * Human sitemap. The XML file at /sitemap.xml is what Google and Bing
 * ingest. This page is the same map, readable, and linked from the footer.
 *
 * Server Component. The groups are generated from the same loaders the
 * indexes use, so a new essay or product appears here without a second edit.
 */

interface Item {
  href: string;
  label: string;
  note?: string;
}

function Group({ id, title, items }: { id: string; title: string; items: readonly Item[] }) {
  return (
    <section aria-labelledby={id} style={{ marginTop: 'var(--space-9)' }}>
      <h2 id={id} className="type-h2">
        {title}
      </h2>
      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          marginTop: 'var(--space-5)',
        }}
      >
        {items.map((item) => (
          <li
            key={item.href + item.label}
            style={{
              paddingBlock: 'var(--space-4)',
              borderTop: 'var(--stroke-hairline) solid var(--color-border)',
            }}
          >
            <Link href={item.href} className="cta-text type-body">
              {item.label}
            </Link>
            {item.note && (
              <span
                className="type-body-sm"
                style={{
                  display: 'block',
                  marginTop: 'var(--space-1)',
                  color: 'var(--color-text-muted)',
                }}
              >
                {item.note}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function SitemapPage() {
  const products = getProducts();
  const essays = getAllEssays();
  const { featured, selected, labs } = getProjectsIndex();
  const projects = [...featured, ...selected, ...labs];

  const primary: Item[] = FOOTER_NAV_LINKS.filter((link) => link.href !== '/contact').map(
    (link) => ({
      href: link.href,
      label: link.label,
    }),
  );

  const projectItems: Item[] = [
    { href: '/projects', label: 'All projects' },
    ...projects
      .filter((project) => project.caseStudy)
      .map((project) => ({
        href: `/projects/${project.caseStudy}`,
        label: project.title,
        note: project.positioning,
      })),
  ];

  const productItems: Item[] = [
    { href: '/products', label: 'All products' },
    ...products
      .filter((product) => product.hasDetail)
      .map((product) => ({
        href: `/products/${product.id}`,
        label: product.name,
        note: `${product.status} · ${product.tagline}`,
      })),
  ];

  const writingItems: Item[] = [
    { href: '/writing', label: 'Writing' },
    ...essays.map((essay) => ({
      href: `/writing/${essay.slug}`,
      label: essay.frontmatter.title,
    })),
  ];

  const consultingItems: Item[] = [
    { href: '/consulting', label: 'Consulting' },
    ...CONSULTING_PAGES.map((page) => ({
      href: page.href,
      label: page.label,
      note: page.description,
    })),
    { href: '/contact', label: "Let's Talk" },
  ];

  const legalItems: Item[] = LEGAL_NAV_LINKS.filter((link) => link.href !== '/sitemap').map(
    (link) => ({
      href: link.href,
      label: link.label,
    }),
  );

  return (
    <main id="main-content">
      <Section divider={false} labelledBy="sitemap-heading">
        <SectionHeader
          id="sitemap-heading"
          label="SITEMAP"
          as="h1"
          size="display-lg"
          title="Everything on this site."
          titleMaxCh={20}
          leadMaxCh={62}
          lead="The public pages, grouped the way the site is organized. Search engines use the XML file. This page is for a person."
        />

        <p className="type-body" style={{ marginTop: 'var(--space-6)' }}>
          <a href="/sitemap.xml" className="cta-text">
            sitemap.xml →
          </a>
        </p>

        <Group id="sitemap-primary" title="Start" items={primary} />
        <Group id="sitemap-work" title="Projects" items={projectItems} />
        <Group id="sitemap-products" title="Products" items={productItems} />
        <Group id="sitemap-writing" title="Writing" items={writingItems} />
        <Group id="sitemap-consulting" title="Consulting" items={consultingItems} />
        <Group id="sitemap-legal" title="Legal" items={legalItems} />
      </Section>
    </main>
  );
}
