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
    <div className="mx-auto min-h-screen w-full max-w-[1400px] px-6 pb-16 pt-28 md:px-12 md:pb-24 md:pt-36 xl:px-20">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="w-full">
        <Link href="/certificates" className="text-link mb-12 md:mb-16">
          <span>Back to Certificates</span>
          <ArrowLeft size={16} strokeWidth={1.6} />
        </Link>

        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-white/60">{cert.issuer}</span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60">
                {cert.date}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-medium tracking-[-0.05em] text-white text-balance">
              {cert.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              {cert.link && (
                <Link
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  <span>Verify on {cert.issuer}</span>
                  <ExternalLink size={16} strokeWidth={1.6} />
                </Link>
              )}
              {cert.downloadUrl && (
                <a
                  href={safeUrl(cert.downloadUrl)}
                  download
                  className="text-link"
                >
                  <span>Download Certificate (PDF)</span>
                  <Download size={16} strokeWidth={1.6} />
                </a>
              )}
            </div>
          </div>

          {cert.badge && (
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden border border-white/10 p-2 md:h-28 md:w-28">
              <Image
                src={safeUrl(cert.badge)}
                alt={`${cert.title} badge`}
                width={112}
                height={112}
                className="h-full w-full object-contain"
              />
            </div>
          )}
        </div>

        <div className={`grid gap-10 ${cert.badges && cert.badges.length > 0 ? 'lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)] lg:items-start' : ''}`}>
          {cert.pdfUrl && (
            <div className={`relative w-full overflow-hidden border border-white/10 ${cert.pdfUrl.endsWith('.pdf') ? 'aspect-[4/3] md:aspect-[16/9]' : ''}`}>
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
                    className="w-full h-auto block"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/20" aria-hidden="true" />
                </div>
              )}
            </div>
          )}

          {cert.badges && cert.badges.length > 0 && (
            <div>
              <h2 className="mb-6 text-3xl font-medium tracking-[-0.05em] text-white">
                Courses completed for this certificate
              </h2>
              <div className="flex flex-col">
                {cert.badges.map((badge, idx) => (
                  <div key={idx} className="group flex flex-col justify-between gap-4 border-b border-white/10 py-5 sm:flex-row sm:items-center">
                    <span className="text-white/85 transition-colors group-hover:text-white">
                      {badge.title}
                    </span>
                    <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
                      {badge.downloadUrl && (
                        <a
                          href={safeUrl(badge.downloadUrl)}
                          download
                          className="text-link"
                        >
                          <span>Download</span>
                          <Download size={16} strokeWidth={1.6} />
                        </a>
                      )}
                      {badge.link && (
                        <Link
                          href={badge.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                        >
                          <span>Verify</span>
                          <ExternalLink size={16} strokeWidth={1.6} />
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
          <Link href="/certificates" className="text-link">
            <span>Back to Certificates</span>
            <ArrowLeft size={16} strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </div>
  );
}
