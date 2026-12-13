'use client';

import { toolGroups } from '@/data/skills';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';

const EASE = [0.16, 1, 0.3, 1] as const;

const Techs = () => {
  return (
    <section
      className="relative border-t border-white/10 bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="stack"
      aria-label="Technology stack"
    >
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <SectionHeader
          sticky
          title="Tools I use"
          description="Languages, frameworks, databases, and cloud services used across shipped projects."
        />

        <div className="border-t border-white/10">
          {toolGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: groupIndex * 0.06, ease: EASE }}
              className="grid gap-4 border-b border-white/10 py-7 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-8"
            >
              <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/55">
                {group.category}
              </span>
              <div className="flex flex-wrap gap-x-6 gap-y-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-base font-medium tracking-tight text-white/80 transition-colors duration-200 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Techs;
