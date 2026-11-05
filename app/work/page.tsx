'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getProjectCategories, ProjectCategory, projects } from '@/constants/projects';
import FilterTabs from '@/components/ui/FilterTabs';
import ProjectCard from '@/components/ui/ProjectCard';

const TABS = ['All', 'Web Apps', 'AI', 'Cloud', 'Full-Stack'];

const CATEGORY_MAP: Record<string, ProjectCategory> = {
  'Web Apps': 'web',
  'AI': 'ai',
  'Cloud': 'cloud',
  'Full-Stack': 'fullstack',
};

export default function WorkPage() {
  const [active, setActive] = useState('All');

  const filtered = useMemo(() => (
    active === 'All'
      ? projects
      : projects.filter((p) => getProjectCategories(p).includes(CATEGORY_MAP[active]))
  ), [active]);

  const siteUrl = 'https://freddymorara.tech';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: "Things I've Built – Production Projects & Case Studies",
    description:
      'Curated portfolio of deployed AI applications, full-stack monorepos, and cloud services architected and shipped by Fredrick Momanyi Morara.',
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
    <main className="min-h-screen px-6 pt-32 pb-16 text-white md:px-12 md:py-24 xl:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="w-full">
        {/* Back nav */}
        <Link
          href="/"
          className="mb-12 hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start md:inline-flex md:mb-16"
        >
          <ArrowLeft size={14} />
          <span>Home</span>
        </Link>

        {/* Header */}
        <div className="mb-12 max-w-3xl space-y-6 md:mb-16">
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-white/95">
            Things I&apos;ve Built
          </h1>
          <p className="max-w-2xl text-lg text-white/70">
            Deployed applications built while studying. Each one involved choosing a stack, solving a real problem, and getting it to a live URL.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mb-12">
          <FilterTabs tabs={TABS} active={active} onChange={setActive} />
        </div>

        {/* Project list */}
        {filtered.length > 0 ? (
          <div>
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-white/60 py-24 text-center">No projects in this category yet.</p>
        )}
      </div>
    </main>
  );
}
