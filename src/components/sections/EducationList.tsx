'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { EducationItem } from '@/data/education';

const EASE = [0.16, 1, 0.3, 1] as const;

const KIND_LABELS: Record<EducationItem['kind'], string> = {
  degree: 'Degree',
  nanodegree: 'Nanodegree',
  scholarship: 'Scholarship',
  certificate: 'Certificate',
};

export default function EducationList({
  items,
  detailed = false,
  headingLevel = 'h3',
}: {
  items: EducationItem[];
  detailed?: boolean;
  headingLevel?: 'h2' | 'h3';
}) {
  const Heading = headingLevel;

  return (
    <div className="border-t border-white/10">
      {items.map((item, index) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55, delay: (index % 5) * 0.05, ease: EASE }}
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
            <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/55">
              {KIND_LABELS[item.kind]}
            </span>
            <Heading className="mt-2 text-2xl font-medium tracking-tight text-white/90 transition-colors duration-300 group-hover:text-white md:text-3xl">
              {item.href ? (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 transition-transform duration-200 hover:text-white active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
                >
                  <span>{item.title}</span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.6}
                    className="shrink-0 text-accent-sunset-start transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              ) : (
                item.title
              )}
            </Heading>
            <p className="mt-1 text-base text-white/55">{item.issuer}</p>
            {detailed && item.description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60 text-pretty">
                {item.description}
              </p>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );
}
