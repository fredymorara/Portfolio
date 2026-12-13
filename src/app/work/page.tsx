'use client';

import { useState, useMemo } from 'react';
import { getProjectCategories, ProjectCategory, projects } from '@/data/projects';
import PageHeader from '@/components/layout/PageHeader';
import FilterTabs, { FilterTabItem } from '@/components/ui/FilterTabs';
import ProjectCard from '@/components/ui/ProjectCard';

const CATEGORY_MAP: Record<string, ProjectCategory> = {
  'Full-Stack': 'fullstack',
  AI: 'ai',
  Cloud: 'cloud',
  'Web Apps': 'web',
};

const TAB_LABELS = ['All', 'Full-Stack', 'AI', 'Cloud', 'Web Apps'] as const;

export default function WorkPage() {
  const [active, setActive] = useState<string>('All');

  const tabs: FilterTabItem[] = useMemo(
    () =>
      TAB_LABELS.map((label) => ({
        label,
        count:
          label === 'All'
            ? projects.length
            : projects.filter((p) => getProjectCategories(p).includes(CATEGORY_MAP[label])).length,
      })),
    []
  );

  const filtered = useMemo(
    () =>
      active === 'All'
        ? projects
        : projects.filter((p) => getProjectCategories(p).includes(CATEGORY_MAP[active])),
    [active]
  );

  const siteUrl = 'https://freddymorara.tech';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Selected Projects & Case Studies | Fredrick Momanyi Morara',
    description:
      'Deployed web applications, AI agents, and full-stack projects built by Fredrick Momanyi Morara.',
    url: `${siteUrl}/work`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: p.title,
        url: `${siteUrl}/work/${p.slug}`,
      })),
    },
  };

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1400px] px-6 pb-20 pt-28 text-white md:px-12 md:pb-28 md:pt-36 xl:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        backHref="/"
        backLabel="Home"
        title="Work"
        description="Deployed web applications, AI tools, and backend services. Each entry covers the problem, stack decisions, and source code."
      />

      <div className="mb-10">
        <FilterTabs tabs={tabs} active={active} onChange={setActive} />
      </div>

      {filtered.length > 0 ? (
        <div className="border-b border-white/10">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <p className="border-t border-white/10 py-12 text-center text-lg text-white/60">
          No projects in this category yet.
        </p>
      )}
    </div>
  );
}
