'use client';

import { skills } from '@/constants/skills';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const About = () => {
  return (
    <section
      className="relative bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="about"
      aria-label="How Fredrick works"
    >
      <div className="mx-auto grid w-full max-w-[1400px] gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-90px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lg:sticky lg:top-32 lg:self-start"
        >
          <h2 className="max-w-[11ch] text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-white md:text-6xl lg:text-[4.2rem]">
            Taken all the way to running software.
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-white/60 text-pretty">
            I&apos;m Fredrick M. Morara, an early-career full-stack developer with a
            focus on practical AI. I&apos;ve built and deployed web applications with
            React, Next.js, Node.js and Python, and wired real AI features — RAG
            pipelines and LLM APIs — into working products. I&apos;m looking for a role
            where I can grow fast and contribute real work.
          </p>
        </motion.div>

        <div className="border-t border-white/10">
          {skills.map((skill, index) => (
            <motion.article
              key={skill.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
              className="group flex flex-col gap-4 border-b border-white/10 py-8 transition-colors duration-500 hover:border-white/25 md:flex-row md:gap-10 md:py-10"
            >
              <div className="flex min-w-0 items-center gap-4 md:w-2/5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-sunset-start transition-shadow duration-500 group-hover:shadow-[0_0_14px_var(--accent-glow)]" />
                <h3 className="text-2xl font-medium tracking-tight text-white/90 transition-colors duration-500 group-hover:text-white md:text-3xl">
                  {skill.title.label}
                </h3>
              </div>
              <p className="max-w-xl text-base leading-relaxed text-white/60 md:w-3/5 md:text-lg">
                {skill.content}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
