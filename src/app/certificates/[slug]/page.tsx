import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ExternalLink, Download } from 'lucide-react';
import { Metadata } from 'next';
import { certifications, getPrioritizedCertifications } from '@/data/certifications';
import { safeUrl } from '@/lib/utils';
import PageHeader from '@/components/layout/PageHeader';

const CATEGORY_LABELS = {
  ai: 'AI & ML',
  cloud: 'Cloud',
  fullstack: 'Full-Stack',
  fundamentals: 'Fundamentals',
} as const;

export function generateStaticParams() {
  return certifications
    .filter((cert) => cert.slug)
    .map((cert) => ({
      slug: cert.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cert = certifications.find((c) => c.slug === slug);

  if (!cert) {
    return {
      title: 'Credential Not Found',
    };
  }

  const siteUrl = 'https://freddymorara.tech';
  const pageUrl = `${siteUrl}/certificates/${slug}`;
  const title = `${cert.title} | ${cert.issuer}`;
  const description = `Verified ${cert.title} certificate issued by ${cert.issuer} (${cert.date}). Curriculum, verification link, and downloadable proof.`;

  let imageUrl = `${siteUrl}/opengraph-image.jpg`;
  if (cert.badge) {
    imageUrl = `${siteUrl}${safeUrl(cert.badge)}`;
  } else if (cert.pdfUrl && !cert.pdfUrl.endsWith('.pdf')) {
    imageUrl = `${siteUrl}${safeUrl(cert.pdfUrl)}`;
  }

  return {
    title,
    description,
    keywords: [
      cert.title,
      cert.issuer,
      'Fredrick Momanyi Morara',
      'Credential Verification',
      'Industry Certification',
      cert.category,
      'Software Engineer Kenya',
      'AI Engineer',
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title,
      description,
      siteName: 'Fredrick Momanyi Morara Portfolio',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${cert.title} certificate badge`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function CredentialDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const orderedWithSlugs = getPrioritizedCertifications().filter((c) => Boolean(c.slug));
  const certIndex = orderedWithSlugs.findIndex((c) => c.slug === slug);
  const cert = certIndex >= 0 ? orderedWithSlugs[certIndex] : undefined;

  if (!cert) {
    notFound();
  }

  const prevCert = certIndex > 0 ? orderedWithSlugs[certIndex - 1] : null;
  const nextCert =
    certIndex < orderedWithSlugs.length - 1 ? orderedWithSlugs[certIndex + 1] : null;

  const siteUrl = 'https://freddymorara.tech';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOccupationalCredential', 'Course'],
        '@id': `${siteUrl}/certificates/${slug}#certificate`,
        name: cert.title,
        description: `Verified certificate in ${cert.title} issued by ${cert.issuer}.`,
        credentialCategory: 'Certification',
        educationalLevel: 'Professional',
        recognizedBy: {
          '@type': 'Organization',
          name: cert.issuer,
        },
        url: `${siteUrl}/certificates/${slug}`,
        image: cert.badge ? `${siteUrl}${safeUrl(cert.badge)}` : `${siteUrl}/opengraph-image.jpg`,
        validates: cert.title,
        dateCreated: cert.date,
        author: {
          '@type': 'Person',
          name: 'Fredrick Momanyi Morara',
          url: siteUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/certificates/${slug}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Certificates',
            item: `${siteUrl}/certificates`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: cert.title,
            item: `${siteUrl}/certificates/${slug}`,
          },
        ],
      },
    ],
  };

  const hasCourses = Boolean(cert.badges && cert.badges.length > 0);

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1400px] px-6 pb-20 pt-28 md:px-12 md:pb-28 md:pt-36 xl:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        backHref="/certificates"
        backLabel="All certificates"
        title={cert.title}
        meta={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/55">
            <span>{cert.issuer}</span>
            <span className="h-1 w-1 rounded-full bg-accent-sunset-start" aria-hidden="true" />
            <span>{cert.date}</span>
            <span className="text-white/25" aria-hidden="true">·</span>
            <span>{CATEGORY_LABELS[cert.category]}</span>
          </div>
        }
        actions={
          <>
            {cert.link && (
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>Verify on {cert.issuer}</span>
                <ExternalLink size={16} strokeWidth={1.6} />
              </a>
            )}
            {cert.downloadUrl && (
              <a href={safeUrl(cert.downloadUrl)} download className="text-link">
                <span>Download Certificate (PDF)</span>
                <Download size={16} strokeWidth={1.6} />
              </a>
            )}
          </>
        }
        aside={
          cert.badge ? (
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden border border-white/10 p-2 md:h-28 md:w-28">
              <Image
                src={safeUrl(cert.badge)}
                alt={`${cert.title} badge`}
                width={112}
                height={112}
                className="h-full w-full object-contain"
              />
            </div>
          ) : undefined
        }
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)] lg:items-start">
        {cert.pdfUrl ? (
          <div
            className={`relative w-full overflow-hidden border border-white/10 ${
              cert.pdfUrl.endsWith('.pdf') ? 'aspect-[4/3] md:aspect-[16/9]' : ''
            }`}
          >
            {cert.pdfUrl.endsWith('.pdf') ? (
              <iframe
                src={`${safeUrl(cert.pdfUrl)}#toolbar=0&view=FitH`}
                className="h-full w-full"
                title={`${cert.title} Certificate`}
              />
            ) : (
              <div className="relative">
                <Image
                  src={safeUrl(cert.pdfUrl)}
                  alt={`${cert.title} Certificate`}
                  width={1200}
                  height={800}
                  className="block h-auto w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/15" aria-hidden="true" />
              </div>
            )}
          </div>
        ) : (
          <div className="border border-white/10 bg-card-bg p-8">
            <p className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/55">
              Online verification
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/65">
              This credential is verified directly through {cert.issuer}. Use the verification link above to inspect the official record.
            </p>
          </div>
        )}

        {hasCourses ? (
          <div>
            <h2 className="mb-6 text-2xl font-medium tracking-tight text-white md:text-3xl">
              Courses completed ({cert.badges!.length})
            </h2>
            <div className="flex flex-col border-t border-white/10">
              {cert.badges!.map((badge, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col justify-between gap-4 border-b border-white/10 py-5 sm:flex-row sm:items-center"
                >
                  <span className="text-white/85 transition-colors group-hover:text-white">
                    {badge.title}
                  </span>
                  <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
                    {badge.downloadUrl && (
                      <a href={safeUrl(badge.downloadUrl)} download className="text-link text-sm">
                        <span>PDF</span>
                        <Download size={15} strokeWidth={1.6} />
                      </a>
                    )}
                    {badge.link && (
                      <a
                        href={badge.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link text-sm"
                      >
                        <span>Verify</span>
                        <ExternalLink size={15} strokeWidth={1.6} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <aside className="border-t border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 py-4">
              <span className="font-Silkscreen text-xs uppercase tracking-[0.18em] text-white/55">
                Issuer
              </span>
              <span className="text-base text-white/90">{cert.issuer}</span>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 py-4">
              <span className="font-Silkscreen text-xs uppercase tracking-[0.18em] text-white/55">
                Track
              </span>
              <span className="text-base text-white/90">{CATEGORY_LABELS[cert.category]}</span>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 py-4">
              <span className="font-Silkscreen text-xs uppercase tracking-[0.18em] text-white/55">
                Issued
              </span>
              <span className="text-base text-white/90">{cert.date}</span>
            </div>
          </aside>
        )}
      </div>

      <nav
        aria-label="Certificate navigation"
        className="mt-20 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-2"
      >
        <div>
          {prevCert && (
            <Link href={`/certificates/${prevCert.slug}`} className="text-link text-link-back">
              <ArrowLeft size={16} strokeWidth={1.6} />
              <span>Previous: {prevCert.title}</span>
            </Link>
          )}
        </div>
        <div className="sm:flex sm:justify-end">
          {nextCert && (
            <Link href={`/certificates/${nextCert.slug}`} className="text-link">
              <span>Next: {nextCert.title}</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
