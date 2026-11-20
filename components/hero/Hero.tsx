'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

const name = ['FREDRICK', 'MORARA'];

const roles = [
  'Full-stack engineer',
  'Practical AI, shipped',
  'Interface down to database',
];

const letter = {
  // The rise stays inside the word's clipping box. A larger offset sliced
  // large type in half on tablets as each character emerged.
  hidden: { y: '38%', rotateX: -38, opacity: 0, filter: 'blur(6px)' },
  visible: { y: '0%', rotateX: 0, opacity: 1, filter: 'blur(0px)' },
};

function KineticName({ reduce }: { reduce: boolean | null }) {
  return (
    <h1 aria-label="Fredrick Morara" className="flex flex-col font-Outfit font-semibold uppercase leading-[0.82] tracking-[-0.055em] text-white">
      {name.map((word, wordIndex) => (
        <span key={word} aria-hidden="true" className="flex overflow-hidden pb-[0.34em] -mb-[0.28em]">
          {word.split('').map((character, charIndex) => (
            <motion.span
              key={`${word}-${charIndex}`}
              className="inline-block origin-bottom"
              variants={reduce ? undefined : letter}
              initial={reduce ? { opacity: 0 } : 'hidden'}
              animate={reduce ? { opacity: 1 } : 'visible'}
              transition={
                reduce
                  ? { duration: 0.4 }
                  : {
                      duration: 1.05,
                      delay: 0.12 + wordIndex * 0.16 + charIndex * 0.042,
                      ease: EASE,
                    }
              }
            >
              {character}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
}

const Hero = () => {
  const reduce = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    <section
      aria-label="Fredrick Momanyi Morara — full-stack and AI developer"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pb-16 pt-28 md:px-12 md:pb-20 xl:px-20"
    >
      {/* The sunset field is global; this only softens it behind the type. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_28%_58%,rgba(5,5,5,0.05)_0%,rgba(5,5,5,0.32)_55%,rgba(5,5,5,0.72)_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <div>
          <div className="text-[clamp(3rem,10.2vw,7rem)]">
            <KineticName reduce={reduce} />
          </div>

          {/* A rule that carries the sunset accent instead of a badge or eyebrow. */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.85, ease: EASE }}
            className="mt-8 h-px w-24 origin-left bg-gradient-to-r from-accent-sunset-start to-accent-sunset-end md:mt-10 md:w-32"
          />

          <div className="mt-7 flex min-h-[3.5rem] flex-col gap-5 md:mt-9 md:min-h-[4rem] lg:flex-row lg:items-end lg:gap-16">
            <div className="flex min-h-[1.6em] shrink-0 items-center overflow-hidden text-xl font-medium tracking-tight text-white/90 md:text-3xl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={roleIndex}
                  initial={reduce ? { opacity: 0 } : { y: '65%', opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                  exit={reduce ? { opacity: 0 } : { y: '-65%', opacity: 0, filter: 'blur(6px)' }}
                  transition={{ duration: reduce ? 0.2 : 0.6, ease: EASE }}
                  className="text-gradient-sunset inline-block whitespace-nowrap"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="max-w-md text-base leading-relaxed text-white/60 md:text-lg">
              I build complete web applications with real AI wired in — from the
              interface down to the database. Looking for the team to build with.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5 md:mt-12">
            <Link href="/#projects" className="text-link text-lg md:text-xl">
              <span>See the work</span>
              <ArrowUpRight size={20} strokeWidth={1.6} />
            </Link>
            <a href="mailto:momanyifredm@gmail.com" className="text-link text-lg md:text-xl">
              <span>Get in touch</span>
              <ArrowUpRight size={20} strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        aria-hidden="true"
        className="absolute bottom-8 right-6 z-10 hidden items-center gap-3 md:flex md:right-12 xl:right-20"
      >
        <span className="font-Silkscreen text-xs uppercase tracking-[0.3em] text-white/60">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-accent-sunset-start"
            animate={reduce ? undefined : { y: ['-100%', '300%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
          />
        </span>
        <ArrowDown size={14} className="text-white/45" strokeWidth={1.5} />
      </motion.div>
    </section>
  );
};

export default Hero;
