'use client';

import { useState, useMemo } from 'react';
import { Certification, getPrioritizedCertifications } from '@/data/certifications';
import PageHeader from '@/components/layout/PageHeader';
import FilterTabs, { FilterTabItem } from '@/components/ui/FilterTabs';
import CertificationRow from '@/components/ui/CertificationRow';

const TAB_LABELS = ['All', 'AI & ML', 'Cloud', 'Full-Stack', 'Fundamentals'] as const;

const CATEGORY_MAP: Record<string, Certification['category']> = {
  'AI & ML': 'ai',
  Cloud: 'cloud',
  'Full-Stack': 'fullstack',
  Fundamentals: 'fundamentals',
};

export default function CertificatesPage() {
  const [active, setActive] = useState<string>('All');
  const prioritizedCertifications = useMemo(() => getPrioritizedCertifications(), []);

  const tabs: FilterTabItem[] = useMemo(
    () =>
      TAB_LABELS.map((label) => ({
        label,
        count:
          label === 'All'
            ? prioritizedCertifications.length
            : prioritizedCertifications.filter((c) => c.category === CATEGORY_MAP[label]).length,
      })),
    [prioritizedCertifications]
  );

  const filtered = useMemo(
    () =>
      active === 'All'
        ? prioritizedCertifications
        : prioritizedCertifications.filter((c) => c.category === CATEGORY_MAP[active]),
    [active, prioritizedCertifications]
  );

  const siteUrl = 'https://freddymorara.tech';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Certificates | Fredrick Momanyi Morara',
    description:
      'Verified technical certificates across Microsoft Learn, DataCamp, Cisco Networking Academy, IBM SkillsBuild, and Codecademy.',
    url: `${siteUrl}/certificates`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: prioritizedCertifications.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: c.title,
        url: c.slug ? `${siteUrl}/certificates/${c.slug}` : c.link || `${siteUrl}/certificates`,
      })),
    },
  };

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1400px] px-6 pb-20 pt-28 md:px-12 md:pb-28 md:pt-36 xl:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        backHref="/"
        backLabel="Home"
        title="Certificates"
        description="Verified credentials across AI engineering, Microsoft Azure, cloud infrastructure, and full-stack development from Microsoft Learn, DataCamp, Cisco, IBM SkillsBuild, and Codecademy."
      />

      <div className="mb-10">
        <FilterTabs tabs={tabs} active={active} onChange={setActive} />
      </div>

      {filtered.length > 0 ? (
        <div className="border-t border-white/10">
          {filtered.map((cert, idx) => (
            <CertificationRow
              key={cert.id}
              cert={cert}
              index={idx}
              showCategory
              animate={false}
            />
          ))}
        </div>
      ) : (
        <p className="border-t border-white/10 py-12 text-center text-lg leading-relaxed text-white/60">
          No certificates in this category yet.
        </p>
      )}
    </div>
  );
}
