import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ExternalLink, Download } from 'lucide-react';
import { Metadata } from 'next';
import { certifications } from '@/constants/certifications';
import { safeUrl } from '@/lib/utils';

export function generateStaticParams() {
  return certifications
    .filter((cert) => cert.slug)
    .map((cert) => ({
      slug: cert.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cert = certifications.find((c) => c.slug === slug);

  if (!cert) {
    return {
      title: 'Credential Not Found',
    };
  }

  const siteUrl = 'https://freddymorara.tech';
  const pageUrl = `${siteUrl}/certificates/${slug}`;
  const title = `${cert.title} Certification & Verification | Fredrick M. Morara`;
  const description = `Verified ${cert.title} certificate issued by ${cert.issuer} (${cert.date}). Curriculum, skills validation, and official proof portfolio by Fredrick Momanyi Morara.`;
  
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
      'Fredrick Morara',
      'Freddy Morara',
      'Credential Verification',
      'Industry Certification',
      cert.category,
      'Continuous Learning',
      'Software Engineer Kenya',
      'AI Engineer',
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title: `${cert.title} – ${cert.issuer}`,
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
      title: `${cert.title} – ${cert.issuer}`,
      description,
      images: [imageUrl],
    },
  };
}

export default async function CredentialDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cert = certifications.find((c) => c.slug === slug);

  if (!cert) {
    notFound();
  }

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
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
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

  return (
    <main className="min-h-screen px-6 pt-32 pb-16 text-white md:px-12 md:py-24 xl:px-20">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="w-full">
        <Link
          href="/certificates"
          className="mb-12 hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start md:inline-flex md:mb-16"
        >
          <ArrowLeft size={14} />
          <span>Back to Certificates</span>
        </Link>

        <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-white/70">{cert.issuer}</span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <span className="text-xs font-Silkscreen text-white/65 uppercase tracking-widest">{cert.date}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-white/95">
              {cert.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {cert.link && (
                <Link
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                >
                  <ExternalLink size={14} />
                  <span>Verify on {cert.issuer}</span>
                </Link>
              )}
              {cert.downloadUrl && (
                <a
                  href={safeUrl(cert.downloadUrl)}
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                >
                  <Download size={14} />
                  <span>Download Certificate (PDF)</span>
                </a>
              )}
            </div>
          </div>

          {cert.badge && (
            <div className="shrink-0 h-24 w-24 md:h-28 md:w-28 rounded-2xl bg-white/5 overflow-hidden border border-white/10 p-2 flex items-center justify-center shadow-lg">
              <Image
                src={safeUrl(cert.badge)}
                alt={`${cert.title} badge`}
                width={112}
                height={112}
                className="h-full w-full object-contain rounded-xl"
              />
            </div>
          )}
        </div>

        <div className={`grid gap-10 ${cert.badges && cert.badges.length > 0 ? 'lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)] lg:items-start' : ''}`}>
          {cert.pdfUrl && (
            <div className={`relative rounded-xl border border-white/10 overflow-hidden bg-white/5 w-full ${cert.pdfUrl.endsWith('.pdf') ? 'aspect-[4/3] md:aspect-[16/9]' : ''}`}>
              {cert.pdfUrl.endsWith('.pdf') ? (
                <iframe
                  src={`${safeUrl(cert.pdfUrl)}#toolbar=0&view=FitH`}
                  className="w-full h-full"
                  title={`${cert.title} Certificate`}
                />
              ) : (
                <div className="relative">
                  <Image
                    src={safeUrl(cert.pdfUrl)}
                    alt={`${cert.title} Certificate`}
                    width={1200}
                    height={800}
                    className="w-full h-auto block rounded-xl"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/20" aria-hidden="true" />
                </div>
              )}
            </div>
          )}

          {cert.badges && cert.badges.length > 0 && (
            <div>
              <h2 className="mb-6 text-2xl font-medium text-white/90">Courses completed for this certificate</h2>
              <div className="flex flex-col gap-3">
                {cert.badges.map((badge, idx) => (
                  <div key={idx} className="group flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-card-bg px-6 py-4 transition-colors hover:border-white/20 sm:flex-row sm:items-center">
                    <span className="text-white/80 transition-colors group-hover:text-white">
                      {badge.title}
                    </span>
                    <div className="flex shrink-0 items-center gap-2">
                      {badge.downloadUrl && (
                        <a
                          href={safeUrl(badge.downloadUrl)}
                          download
                          className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/70 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                        >
                          <Download size={12} />
                          <span>Download</span>
                        </a>
                      )}
                      {badge.link && (
                        <Link
                          href={badge.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/70 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                        >
                          <ExternalLink size={12} />
                          <span>Verify</span>
                        </Link>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-24 border-t border-white/10 pt-12">
          <Link
            href="/certificates"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
          >
            <ArrowLeft size={14} />
            <span>Back to Certificates</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
