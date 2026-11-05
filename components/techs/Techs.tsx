'use client';

import { slugs, techs } from '@/constants/skills';
import dynamic from 'next/dynamic';

const IconCloud = dynamic(() => import('../ui/icon-cloud'), {
  ssr: false,
  loading: () => <div className="w-72 h-72 rounded-full border border-white/5 animate-pulse" />,
});
import { motion } from 'framer-motion';

const Techs = () => {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-16 md:py-24" id="stack" aria-label="Technology Stack">
      <div className="relative z-10 w-full max-w-7xl">
        <div className="mb-12 space-y-6 text-center flex flex-col items-center">
          <h2 className="text-4xl font-medium tracking-tight md:text-6xl lg:text-7xl text-white/95">
            The Stack
          </h2>
          <p className="max-w-2xl text-lg text-white/70 md:text-xl">
            The tools I&apos;ve worked with across real projects, covering web frameworks, AI libraries, cloud services, and databases.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:w-1/2"
          >
            {techs.map((tech, index) => (
              <motion.div
                key={tech.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.03, ease: [0.32, 0.72, 0, 1] }}
                className="group relative rounded-full border border-white/10 bg-card-bg px-6 py-3 transition-transform duration-500 ease-cinema hover:scale-105 hover:bg-white/5 active:scale-95"
              >
                <div 
                  className="absolute inset-0 rounded-full opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-20 pointer-events-none"
                  style={{ background: tech.bgColor }}
                />
                <span className="relative z-10 font-medium tracking-wide text-white/90">{tech.label}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="hidden lg:flex relative items-center justify-center lg:w-1/2"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <IconCloud iconSlugs={slugs} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Techs;
