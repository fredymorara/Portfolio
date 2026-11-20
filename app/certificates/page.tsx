'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Certification, getPrioritizedCertifications } from '@/constants/certifications';
import FilterTabs from '@/components/ui/FilterTabs';

const TABS = ['All', 'AI & ML', 'Cloud', 'Full-Stack', 'Fundamentals'];

const CATEGORY_MAP: Record<string, Certification['category']> = {
  'AI & ML': 'ai',
  'Cloud': 'cloud',
  'Full-Stack': 'fullstack',
  'Fundamentals': 'fundamentals',
};

export default function CertificatesPage() {
  const [active, setActive] = useState('All');
  const prioritizedCertifications = useMemo(() => getPrioritizedCertifications(), []);

  const filtered = useMemo(() => (
    active === 'All'
      ? prioritizedCertifications
      : prioritizedCertifications.filter((c) => c.category === CATEGORY_MAP[active])
  ), [active, prioritizedCertifications]);

  const siteUrl = 'https://freddymorara.tech';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Certificates – Continuous Learning',
    description:
      'Verified technical certificates and curriculum paths across Azure AI, Cisco Networking Academy, DataCamp, and IBM SkillsBuild by Fredrick Momanyi Morara.',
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
    <div className="mx-auto min-h-screen w-full max-w-[1400px] px-6 pb-16 pt-28 md:px-12 md:pb-24 md:pt-36 xl:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="w-full">
        {/* Back nav */}
        <Link href="/" className="text-link mb-12 md:mb-16">
          <span>Home</span>
          <ArrowLeft size={16} strokeWidth={1.6} />
        </Link>

        {/* Header */}
        <div className="mb-12 max-w-3xl space-y-6 md:mb-16">
          <h1 className="text-5xl md:text-7xl font-medium tracking-[-0.05em] text-white">
            Certificates
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-white/60 text-pretty">
            Alongside building, I&apos;ve been studying systematically, covering AI fundamentals, cloud infrastructure, and software engineering across Google, Microsoft, AWS, and DataCamp.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mb-12">
          <FilterTabs tabs={TABS} active={active} onChange={setActive} />
        </div>

        {/* Count */}
        <p
          aria-live="polite"
          aria-atomic="true"
          className="mb-8 font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60"
        >
          {filtered.length} certificate{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Certificate list */}
        {filtered.length > 0 ? (
          <div className="divide-y divide-white/10">
            {filtered.map((cert) => {
              const catName = {
                ai: 'AI & ML',
                cloud: 'Cloud',
                fullstack: 'Full-Stack',
                fundamentals: 'Fundamentals',
              }[cert.category] || 'Fundamentals';

              return (
                <article
                  key={cert.id}
                  aria-label={`Certificate: ${cert.title}`}
                  className="group flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col gap-1.5">
                      <h2 className="text-lg font-medium text-white/90 transition-colors duration-300 group-hover:text-white">
                        {cert.slug ? (
                          <Link
                            href={`/certificates/${cert.slug}`}
                            className="text-link"
                          >
                            <span>{cert.title}</span>
                            <ArrowUpRight size={16} strokeWidth={1.6} />
                          </Link>
                        ) : cert.link ? (
                          <Link
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link"
                          >
                            <span>{cert.title}</span>
                            <ArrowUpRight size={16} strokeWidth={1.6} />
                          </Link>
                        ) : (
                          cert.title
                        )}
                      </h2>
                      <div className="flex items-center gap-3">
                        <span className="text-white/60">{cert.issuer}</span>
                        <span className="text-white/30" aria-hidden="true">·</span>
                        <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60">
                          {cert.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-4">
                    <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60">
                      {catName}
                    </span>
                    {cert.slug ? (
                      <>
                        <Link
                          href={`/certificates/${cert.slug}`}
                          className="text-link"
                        >
                          <span>Details</span>
                          <ArrowUpRight size={16} strokeWidth={1.6} />
                        </Link>
                        {cert.link && (
                          <Link
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link"
                          >
                            <span>Verify</span>
                            <ExternalLink size={16} strokeWidth={1.6} />
                          </Link>
                        )}
                      </>
                    ) : cert.link ? (
                      <Link
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        <span>View</span>
                        <ExternalLink size={16} strokeWidth={1.6} />
                      </Link>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="border-t border-white/10 py-12 text-center text-lg leading-relaxed text-white/60">
            No certificates in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}
