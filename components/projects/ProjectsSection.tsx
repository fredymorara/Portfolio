'use client';

import Projects from './Projects';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const ProjectsSection = () => {
  return (
    <section
      className="relative bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="projects"
      aria-label="Selected projects"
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
            <h2 className="text-4xl font-medium leading-none tracking-[-0.05em] text-white md:text-7xl">
              Selected work
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
              Deployed applications, each one a decision about the stack, a real
              problem, and a live URL.
            </p>
          </div>
          <Link href="/work" className="text-link shrink-0 text-base">
            <span>All projects</span>
            <ArrowUpRight size={18} strokeWidth={1.6} />
          </Link>
        </motion.div>

        <Projects />
      </div>
    </section>
  );
};

export default ProjectsSection;
