'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { capabilities } from '@/data/skills';
import { experience } from '@/data/education';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';

const EASE = [0.16, 1, 0.3, 1] as const;

const About = () => {
  return (
    <section
      className="relative bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="about"
      aria-label="How Fredrick works"
    >
      <div className="mx-auto grid w-full max-w-[1400px] gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <SectionHeader
          sticky
          title="Taken all the way to running software"
          description="I'm Fredrick M. Morara, an early-career full-stack developer focused on practical AI. I've built and deployed web apps with React, Next.js, Node.js, and Python, wiring RAG pipelines and LLM APIs into products people use."
          action={{ label: 'Experience & education', href: '/education' }}
          headlineClassName="max-w-[11ch] text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-white md:text-6xl lg:text-[4.2rem]"
        />

        <div className="space-y-14">
          <div className="border-t border-white/10">
            {capabilities.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
                className="group flex flex-col gap-4 border-b border-white/10 py-8 transition-colors duration-500 hover:border-white/25 md:flex-row md:gap-10 md:py-10"
              >
                <div className="flex min-w-0 items-center gap-4 md:w-2/5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-sunset-start transition-shadow duration-500 group-hover:shadow-[0_0_14px_var(--accent-glow)]" />
                  <h3 className="text-2xl font-medium tracking-tight text-white/90 transition-colors duration-500 group-hover:text-white md:text-3xl">
                    {item.title}
                  </h3>
                </div>
                <p className="max-w-xl text-base leading-relaxed text-white/60 md:w-3/5 md:text-lg">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>

          <div>
            <p className="mb-4 font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/55">
              Recent experience
            </p>
            <div className="border-t border-white/10">
              {experience.map((role) => (
                <div
                  key={role.id}
                  className="flex flex-col justify-between gap-2 border-b border-white/10 py-5 sm:flex-row sm:items-center sm:gap-6"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          role.status === 'in-progress'
                            ? 'bg-accent-sunset-start shadow-[0_0_10px_var(--accent-glow)]'
                            : 'bg-white/25'
                        }`}
                      />
                      <h3 className="text-lg font-medium tracking-tight text-white">
                        {role.role}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-white/55">{role.company}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="font-Silkscreen text-xs uppercase tracking-[0.18em] text-white/55">
                      {role.period}
                    </span>
                    {role.href && (
                      <Link href={role.href} className="text-link text-sm">
                        <span>Case study</span>
                        <ArrowUpRight size={14} strokeWidth={1.6} />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
