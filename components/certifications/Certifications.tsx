'use client';
import { certifications, getFeaturedCertifications } from '@/constants/certifications';
import { motion } from 'framer-motion';
import { Award, ArrowUpRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { safeUrl } from '@/lib/utils';

const Certifications = () => {
  const preview = getFeaturedCertifications();
  const router = useRouter();

  return (
    <section className="relative px-6 py-16 md:py-24" id="certifications" aria-label="Certificates">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-6">
            <h2 className="text-4xl font-medium tracking-tight md:text-6xl lg:text-7xl text-white/95">
              Certificates
            </h2>
            <p className="max-w-2xl text-lg text-white/60 md:text-xl">
              Alongside building, I&apos;ve been studying systematically, covering AI fundamentals, cloud infrastructure, and software engineering across Google, Microsoft, AWS, and DataCamp.
            </p>
          </div>
          <Link
            href="/certificates"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/75 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white focus-visible:border-accent-sunset-start md:self-auto"
          >
            <span>View all {certifications.length} certificates</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="flex flex-col border-t border-white/10 mt-8">
          {preview.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1], delay: (index % 5) * 0.05 }}
              onClick={(event) => {
                if (cert.slug && !(event.target instanceof Element && event.target.closest('a'))) {
                  router.push(`/certificates/${cert.slug}`);
                }
              }}
              onKeyDown={(event) => {
                if (
                  cert.slug &&
                  !(event.target instanceof Element && event.target.closest('a')) &&
                  (event.key === 'Enter' || event.key === ' ')
                ) {
                  event.preventDefault();
                  router.push(`/certificates/${cert.slug}`);
                }
              }}
              role={cert.slug ? 'link' : undefined}
              tabIndex={cert.slug ? 0 : undefined}
              aria-label={cert.slug ? `Read certificate details for ${cert.title}` : undefined}
              className={`group relative flex flex-col justify-between gap-4 py-8 border-b border-white/10 transition-all duration-700 bg-card-bg hover:border-accent-sunset-end/20 hover:shadow-[0_4px_30px_rgba(221,36,118,0.05)] px-4 md:px-8 sm:flex-row sm:items-center ${cert.slug ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start/70' : ''}`}
            >
              <div className="flex items-center gap-6">
                {cert.badge ? (
                  <div className="flex shrink-0 h-14 w-14 items-center justify-center rounded-xl bg-white/5 overflow-hidden border border-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:border-accent-sunset-end/30 group-hover:shadow-[0_0_15px_rgba(221,36,118,0.2)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={safeUrl(cert.badge)} alt={`${cert.title} badge`} className="h-full w-full object-contain p-1" />
                  </div>
                ) : (
                  <div className="flex shrink-0 h-14 w-14 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/30 transition-all duration-500 group-hover:scale-110 group-hover:text-accent-sunset-end group-hover:border-accent-sunset-end/30 group-hover:shadow-[0_0_15px_rgba(221,36,118,0.2)]">
                    <Award size={24} />
                  </div>
                )}
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl md:text-2xl font-medium tracking-tight text-white/90 group-hover:text-white transition-colors duration-500">
                    {cert.title}
                  </h3>
                  <span className="font-Silkscreen text-xs text-white/40 uppercase tracking-widest group-hover:text-accent-sunset-start transition-all duration-500">
                    {cert.issuer}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center shrink-0 mt-4 sm:mt-0 gap-3">
                <span className="text-white/30 text-sm font-medium border border-white/5 bg-white/5 px-4 py-2 rounded-full group-hover:border-white/20 group-hover:text-white/80 transition-all duration-500 hidden md:block">
                  {cert.date}
                </span>
                {cert.slug && (
                  <>
                    <Link
                      href={`/certificates/${cert.slug}`}
                      className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-xs text-white/40 transition-all duration-300 hover:border-white/30 hover:bg-white/5 hover:text-white"
                    >
                      <span className="hidden sm:inline">Details</span>
                      <span className="sm:hidden">More</span>
                    </Link>
                    {cert.link && (
                      <Link
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-xs text-white/40 transition-all duration-300 hover:border-white/30 hover:bg-white/5 hover:text-white"
                      >
                        <ExternalLink size={12} />
                        <span className="hidden sm:inline">Verify</span>
                      </Link>
                    )}
                  </>
                )}
                {!cert.slug && cert.link && (
                  <Link
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-xs text-white/40 transition-all duration-300 hover:border-white/30 hover:bg-white/5 hover:text-white"
                  >
                    <ExternalLink size={12} />
                    <span className="hidden sm:inline">View</span>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-white/30 font-Silkscreen uppercase tracking-widest">
            Showing {preview.length} of {certifications.length}
          </span>
          <Link
            href="/certificates"
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/75 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white focus-visible:border-accent-sunset-start"
          >
            <span>View all {certifications.length} certificates</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
export default Certifications;
