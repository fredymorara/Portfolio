'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Award, ArrowUpRight, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Certification } from '@/data/certifications';
import { safeUrl } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as const;

const CATEGORY_LABELS: Record<Certification['category'], string> = {
  ai: 'AI & ML',
  cloud: 'Cloud',
  fullstack: 'Full-Stack',
  fundamentals: 'Fundamentals',
};

interface CertificationRowProps {
  cert: Certification;
  index?: number;
  showCategory?: boolean;
  animate?: boolean;
}

export default function CertificationRow({
  cert,
  index = 0,
  showCategory = false,
  animate = true,
}: CertificationRowProps) {
  const TitleHeading = showCategory ? 'h2' : 'h3';

  const rowContent = (
    <>
      <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03] text-white/40 transition-colors duration-300 group-hover:border-accent-sunset-start/40 group-hover:text-accent-sunset-start">
        {cert.badge ? (
          <Image
            src={safeUrl(cert.badge)}
            alt=""
            width={26}
            height={26}
            className="h-6 w-6 object-contain"
          />
        ) : (
          <Award size={18} strokeWidth={1.5} />
        )}
      </div>

      <div className="min-w-0">
        <TitleHeading className="text-lg font-medium tracking-tight text-white/85 transition-colors duration-300 group-hover:text-white md:text-xl">
          {cert.slug ? (
            <Link
              href={`/certificates/${cert.slug}`}
              className="inline-block transition-transform duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
            >
              {cert.title}
            </Link>
          ) : cert.link ? (
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
            >
              {cert.title}
            </a>
          ) : (
            cert.title
          )}
        </TitleHeading>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-Silkscreen text-xs uppercase tracking-[0.18em] text-white/55">
          <span>{cert.issuer}</span>
          <span className="text-white/25" aria-hidden="true">·</span>
          <span>{cert.date}</span>
          {showCategory && (
            <>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span className="text-white/70">{CATEGORY_LABELS[cert.category]}</span>
            </>
          )}
        </div>
      </div>

      <div className="col-span-2 flex flex-wrap items-center gap-x-6 gap-y-2 pl-14 sm:col-span-1 sm:justify-end sm:pl-0">
        {cert.slug && (
          <Link href={`/certificates/${cert.slug}`} className="text-link text-sm">
            <span>Details</span>
            <ArrowUpRight size={15} strokeWidth={1.6} />
          </Link>
        )}
        {cert.link && (
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-sm"
          >
            <span>Verify</span>
            <ExternalLink size={14} strokeWidth={1.6} />
          </a>
        )}
      </div>
    </>
  );

  if (!animate) {
    return (
      <article className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-b border-white/10 py-6 transition-colors duration-300 hover:border-white/25 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-7">
        {rowContent}
      </article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.55, delay: (index % 5) * 0.05, ease: EASE }}
      className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-b border-white/10 py-6 transition-colors duration-300 hover:border-white/25 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-7"
    >
      {rowContent}
    </motion.article>
  );
}
