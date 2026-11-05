'use client';

import { skills } from '@/constants/skills';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="relative flex items-center px-6 py-16 md:px-12 md:py-24 xl:px-20" id="about" aria-label="About Fredrick Momanyi Morara">
      <div className="flex w-full flex-col gap-14 lg:flex-row lg:items-center lg:gap-24">
        {/* Left: Editorial Split Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="lg:w-1/2 flex flex-col justify-center"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-white/95 mb-8">
            Early career. <span className="text-accent-sunset-start italic">Real output.</span>
          </h2>
          <p className="text-lg md:text-xl text-white/75 leading-relaxed max-w-xl">
            Hi, I&apos;m <span className="text-white font-medium">Fredrick M. Morara</span>, an early-career full-stack developer with a focus on practical AI. I&apos;ve built and deployed web applications using React, Next.js, Node.js, and Python, and wired real AI features, such as RAG pipelines and LLM APIs, into working products. I&apos;m looking for a role where I can grow fast, contribute real work, and be part of a team building things that matter.
          </p>
        </motion.div>

        {/* Right: Staggered Interactive Cards */}
        <div className="flex flex-col gap-4 lg:w-1/2">
          {skills.map((skill, index) => {
            const Icon = skill.asset.icon;
            return (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: [0.32, 0.72, 0, 1] }}
                className={`double-bezel-outer group min-h-[180px] flex-1 ${index === 1 ? 'lg:-ml-10' : ''} ${index === 2 ? 'lg:-ml-20' : ''}`}
                aria-label={`Core skill: ${skill.title.label}`}
              >
                <div className="double-bezel-inner h-full p-6 md:p-8 relative overflow-hidden flex flex-col justify-between">
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white transition-transform duration-500 ease-cinema group-hover:scale-110">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-2xl font-medium tracking-tight text-white/95">{skill.title.label}</h3>
                  </div>
                  <p className="mt-6 text-white/70 text-base leading-relaxed relative z-10">
                    {skill.content}
                  </p>

                  {/* Subtle hover gradient based on skill color */}
                  <div
                    className="absolute inset-0 z-0 opacity-0 transition-opacity duration-700 ease-cinema mix-blend-screen group-hover:opacity-10 pointer-events-none"
                    style={{ background: `radial-gradient(circle at top right, ${skill.gradientColor}, transparent 70%)` }}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
