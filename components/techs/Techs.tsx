'use client';

import { techs } from '@/constants/skills';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const Techs = () => {
  return (
    <section
      className="relative border-t border-white/10 bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="stack"
      aria-label="Technology stack"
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
            The tools.
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/60">
            Frameworks, languages, cloud services and data stores I&apos;ve used on
            real projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {techs.map((tech, index) => (
            <motion.div
              key={tech.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.05, ease: EASE }}
              className="group flex items-center justify-between gap-4 border-b border-white/10 py-5 pr-4 sm:pr-6"
            >
              <span className="text-base font-medium tracking-tight text-white/75 transition-colors duration-300 group-hover:text-white">
                {tech.label}
              </span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-white/15 transition-[background-color,box-shadow] duration-300 group-hover:bg-accent-sunset-start group-hover:shadow-[0_0_10px_var(--accent-glow)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Techs;
