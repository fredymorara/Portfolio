'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    href: string;
  };
  sticky?: boolean;
  headlineClassName?: string;
}

export default function SectionHeader({
  title,
  description,
  action,
  sticky = false,
  headlineClassName,
}: SectionHeaderProps) {
  const layoutClass = sticky
    ? 'lg:sticky lg:top-32 lg:self-start'
    : 'mb-14 flex flex-col gap-6 md:mb-18 md:flex-row md:items-end md:justify-between';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 0.7, ease: EASE }}
      className={layoutClass}
    >
      <div>
        <h2
          className={
            headlineClassName ??
            'text-4xl font-medium leading-[1.05] tracking-[-0.05em] text-white md:text-6xl'
          }
        >
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/60 text-pretty">
            {description}
          </p>
        )}
        {sticky && action && (
          <Link href={action.href} className="text-link mt-7 text-base">
            <span>{action.label}</span>
            <ArrowUpRight size={16} strokeWidth={1.6} />
          </Link>
        )}
      </div>

      {!sticky && action && (
        <Link href={action.href} className="text-link shrink-0 text-base">
          <span>{action.label}</span>
          <ArrowUpRight size={18} strokeWidth={1.6} />
        </Link>
      )}
    </motion.div>
  );
}
