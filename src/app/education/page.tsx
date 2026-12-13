import Link from 'next/link';
import { ArrowUpRight, FileText } from 'lucide-react';
import { education, experience } from '@/data/education';
import PageHeader from '@/components/layout/PageHeader';
import EducationList from '@/components/sections/EducationList';

const siteUrl = 'https://freddymorara.tech';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Education & Experience | Fredrick Momanyi Morara',
  description:
    'Internships, university degree, nanodegree, scholarship, and technical certifications.',
  url: `${siteUrl}/education`,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: education.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title,
      url: item.href ? `${siteUrl}${item.href}` : `${siteUrl}/education`,
    })),
  },
};

export default function EducationPage() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[1400px] px-6 pb-20 pt-28 md:px-12 md:pb-28 md:pt-36 xl:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        backHref="/"
        backLabel="Home"
        title="Education & Experience"
        description="Internships, university degree, cloud nanodegree, and verified AI engineering tracks."
        actions={
          <a
            href="/docs/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <span>Download resume (PDF)</span>
            <FileText size={16} strokeWidth={1.6} />
          </a>
        }
      />

      <section aria-label="Work experience" className="mb-20">
        <h2 className="mb-6 text-2xl font-medium tracking-tight text-white md:text-3xl">
          Experience
        </h2>
        <div className="border-t border-white/10">
          {experience.map((item) => (
            <article
              key={item.id}
              className="group grid gap-3 border-b border-white/10 py-8 transition-colors duration-300 hover:border-white/25 sm:grid-cols-[11rem_1fr] sm:items-start sm:gap-8"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    item.status === 'in-progress'
                      ? 'bg-accent-sunset-start shadow-[0_0_10px_var(--accent-glow)]'
                      : 'bg-white/20'
                  }`}
                />
                <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60">
                  {item.period}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="text-2xl font-medium tracking-tight text-white md:text-3xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-base text-white/60">{item.company}</p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65 text-pretty">
                  {item.description}
                </p>
                {item.href && (
                  <Link href={item.href} className="text-link mt-5 text-sm">
                    <span>{item.hrefLabel ?? 'View details'}</span>
                    <ArrowUpRight size={15} strokeWidth={1.6} />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Formal education and programs" className="mb-16">
        <h2 className="mb-6 text-2xl font-medium tracking-tight text-white md:text-3xl">
          Education & Training
        </h2>
        <EducationList items={education} detailed headingLevel="h3" />
      </section>

      <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/10 pt-10">
        <Link href="/work" className="text-link">
          <span>View projects</span>
          <ArrowUpRight size={16} strokeWidth={1.6} />
        </Link>
        <Link href="/certificates" className="text-link">
          <span>View all certificates</span>
          <ArrowUpRight size={16} strokeWidth={1.6} />
        </Link>
      </div>
    </div>
  );
}
