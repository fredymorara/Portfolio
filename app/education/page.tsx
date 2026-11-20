import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { education } from '@/constants/education';
import EducationList from '@/components/education/EducationList';

const siteUrl = 'https://freddymorara.tech';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Education – Fredrick Momanyi Morara',
  description:
    'Degree, nanodegree, scholarship and DataCamp certifications, with status and dates.',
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
    <div className="mx-auto min-h-screen w-full max-w-[1400px] px-6 pb-16 pt-28 md:px-12 md:pb-24 md:pt-36 xl:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="w-full">
        <Link href="/" className="text-link mb-12 md:mb-16">
          <span>Home</span>
          <ArrowLeft size={16} strokeWidth={1.6} />
        </Link>

        <div className="mb-14 max-w-3xl space-y-6">
          <h1 className="text-5xl font-medium tracking-[-0.05em] text-white text-balance md:text-7xl">
            Education.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-white/60 text-pretty">
            My degree, nanodegree, scholarship and DataCamp certifications in
            one place, with status and dates.
          </p>
        </div>

        <EducationList items={education} detailed headingLevel="h2" />
      </div>
    </div>
  );
}
