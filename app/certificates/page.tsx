'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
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
    <main className="min-h-screen px-6 pt-32 pb-16 text-white md:px-12 md:py-24 xl:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="w-full">
        {/* Back nav */}
        <Link
          href="/"
          className="mb-12 hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start md:inline-flex md:mb-16"
        >
          <ArrowLeft size={14} />
          <span>Home</span>
        </Link>

        {/* Header */}
        <div className="mb-12 max-w-3xl space-y-6 md:mb-16">
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-white/95">
            Certificates
          </h1>
          <p className="max-w-2xl text-lg text-white/70">
            Alongside building, I&apos;ve been studying systematically, covering AI fundamentals, cloud infrastructure, and software engineering across Google, Microsoft, AWS, and DataCamp.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mb-12">
          <FilterTabs tabs={TABS} active={active} onChange={setActive} />
        </div>

        {/* Count */}
        <p className="text-sm text-white/70 mb-8 font-Silkscreen uppercase tracking-widest">
          {filtered.length} certificate{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Certificate list */}
        {filtered.length > 0 ? (
          <div className="divide-y divide-white/10">
            {filtered.map((cert) => {
              const catStyles = {
                ai: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
                cloud: 'text-sky-300 border-sky-500/30 bg-sky-500/10',
                fullstack: 'text-accent-sunset-end border-accent-sunset-end/30 bg-accent-sunset-end/10',
                fundamentals: 'text-white/75 border-white/15 bg-white/5',
              }[cert.category] || 'text-white/75 border-white/15 bg-white/5';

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
                      <h2 className="text-lg font-medium text-white/90 group-hover:text-white transition-colors duration-300">
                        {cert.slug ? (
                          <Link
                            href={`/certificates/${cert.slug}`}
                            className="inline-flex items-center gap-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start rounded-md"
                          >
                            <span>{cert.title}</span>
                          </Link>
                        ) : cert.link ? (
                          <Link
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start rounded-md"
                          >
                            <span>{cert.title}</span>
                          </Link>
                        ) : (
                          cert.title
                        )}
                      </h2>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-white/70">{cert.issuer}</span>
                        <span className="text-white/30" aria-hidden="true">·</span>
                        <span className="text-xs font-Silkscreen text-white/65 uppercase tracking-widest">{cert.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-Silkscreen uppercase tracking-wider border ${catStyles}`}>
                      {catName}
                    </span>
                    {cert.slug ? (
                      <>
                        <Link
                          href={`/certificates/${cert.slug}`}
                          className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                        >
                          <span>Details</span>
                        </Link>
                        {cert.link && (
                          <Link
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                          >
                            <ExternalLink size={12} />
                            <span>Verify</span>
                          </Link>
                        )}
                      </>
                    ) : cert.link ? (
                      <Link
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                      >
                        <ExternalLink size={12} />
                        <span>View</span>
                      </Link>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="py-24 text-center text-lg text-white/60">
            No certificates in this category yet.
          </p>
        )}
      </div>
    </main>
  );
}
