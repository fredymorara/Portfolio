'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { education } from '@/constants/education';
import EducationList from './EducationList';

const EASE = [0.16, 1, 0.3, 1] as const;

const Education = () => {
  return (
    <section
      className="relative bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="education"
      aria-label="Education"
    >
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-90px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lg:sticky lg:top-32 lg:self-start"
        >
          <h2 className="text-4xl font-medium tracking-[-0.05em] text-white md:text-6xl">
            Education.
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/60 text-pretty">
            The formal route and the self-directed one, running in parallel.
          </p>
          <Link href="/education" className="text-link mt-8 text-base">
            <span>Full education</span>
            <ArrowUpRight size={16} strokeWidth={1.6} />
          </Link>
        </motion.div>

        <EducationList items={education} />
      </div>
    </section>
  );
};

export default Education;
