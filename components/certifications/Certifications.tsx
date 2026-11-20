'use client';

import { certifications, getFeaturedCertifications } from '@/constants/certifications';
import { motion } from 'framer-motion';
import { Award, ArrowUpRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { memo } from 'react';
import { safeUrl } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as const;

const Certifications = memo(function Certifications() {
  const preview = getFeaturedCertifications();

  return (
    <section
      className="relative bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="certifications"
      aria-label="Certificates"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-90px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h2 className="text-4xl font-medium tracking-[-0.05em] text-white md:text-7xl">
              Certificates
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
              Alongside building, I&apos;ve studied systematically across AI, cloud
              infrastructure and software engineering.
            </p>
          </div>
          <Link href="/certificates" className="text-link shrink-0 text-base">
            <span>All {certifications.length} certificates</span>
            <ArrowUpRight size={18} strokeWidth={1.6} />
          </Link>
        </motion.div>

        <div className="border-t border-white/10">
          {preview.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.55, delay: (index % 5) * 0.05, ease: EASE }}
              className="group grid gap-4 border-b border-white/10 py-7 transition-colors duration-500 hover:border-white/25 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-7"
            >
              <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03] text-white/40 transition-colors duration-500 group-hover:border-accent-sunset-start/40 group-hover:text-accent-sunset-start">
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
                <h3 className="text-lg font-medium tracking-tight text-white/85 transition-colors duration-300 group-hover:text-white md:text-xl">
                  {cert.slug ? (
                    <Link
                      href={`/certificates/${cert.slug}`}
                      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                    >
                      {cert.title}
                    </Link>
                  ) : cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                    >
                      {cert.title}
                    </a>
                  ) : (
                    cert.title
                  )}
                </h3>
                <p className="mt-1 font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60">
                  {cert.issuer} · {cert.date}
                </p>
              </div>

              <div className="flex items-center gap-6 sm:justify-end">
                {cert.slug && (
                  <Link href={`/certificates/${cert.slug}`} className="text-link text-xs">
                    <span>Details</span>
                    <ArrowUpRight size={14} strokeWidth={1.6} />
                  </Link>
                )}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-xs"
                  >
                    <span>Verify</span>
                    <ExternalLink size={13} strokeWidth={1.6} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Certifications;
