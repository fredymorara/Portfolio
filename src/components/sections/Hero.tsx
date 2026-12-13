'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { useEffect, useState, useSyncExternalStore } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;
const INTRO_STORAGE_KEY = 'portfolio_hero_intro_played';

const subscribeToIntroState = () => () => {};
const getIntroStateSnapshot = () => window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
const getServerIntroStateSnapshot = () => false;

const name = ['FREDRICK', 'MORARA'];

const roles = [
  'Full-stack developer',
  'AI systems builder',
  'Next.js, NestJS and Python',
];

const letter = {
  // The rise stays inside the word's clipping box. A larger offset sliced
  // large type in half on tablets as each character emerged.
  hidden: { y: '38%', rotateX: -38, opacity: 0, filter: 'blur(6px)' },
  visible: { y: '0%', rotateX: 0, opacity: 1, filter: 'blur(0px)' },
};

function KineticName({ instant }: { instant: boolean }) {
  return (
    <h1
      aria-label="Fredrick Morara"
      className="flex flex-col font-Outfit font-semibold uppercase leading-[0.82] tracking-[-0.055em] text-white"
    >
      {name.map((word, wordIndex) => (
        <span key={word} aria-hidden="true" className="flex overflow-hidden pb-[0.34em] -mb-[0.28em]">
          {word.split('').map((character, charIndex) => (
            <motion.span
              key={`${word}-${charIndex}`}
              data-motion-blur
              className="inline-block origin-bottom"
              variants={instant ? undefined : letter}
              initial={instant ? { opacity: 0 } : 'hidden'}
              animate={instant ? { opacity: 1 } : 'visible'}
              transition={
                instant
                  ? { duration: 0.25 }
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
  const skipIntro = useSyncExternalStore(
    subscribeToIntroState,
    getIntroStateSnapshot,
    getServerIntroStateSnapshot
  );

  useEffect(() => {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  }, []);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const instant = Boolean(reduce || skipIntro);

  return (
    <section
      aria-label="Fredrick Momanyi Morara, full-stack and AI developer"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pb-16 pt-28 md:px-12 md:pb-20 xl:px-20"
    >
      {/* The hero lets the global sunset field show through unshaded. */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <div>
          <div className="text-[clamp(3rem,10.2vw,7rem)]">
            <KineticName key={instant ? 'instant' : 'animated'} instant={instant} />
          </div>

          <motion.div
            initial={instant ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={instant ? { duration: 0.2 } : { duration: 1.1, delay: 0.85, ease: EASE }}
            className="mt-8 h-px w-24 origin-left bg-gradient-to-r from-accent-sunset-start to-accent-sunset-end md:mt-10 md:w-32"
          />

          <div className="mt-7 flex min-h-[3.5rem] flex-col gap-5 md:mt-9 md:min-h-[4rem] lg:flex-row lg:items-end lg:gap-16">
            <div className="flex min-h-[1.6em] shrink-0 items-center overflow-hidden text-xl font-medium tracking-tight text-white/90 md:text-3xl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={roleIndex}
                  data-motion-blur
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

            <p className="max-w-lg text-base leading-relaxed text-white/65 md:text-lg text-pretty">
              I build full-stack web applications and integrate AI workflows like RAG
              pipelines and tool-calling agents into working software. Open to junior
              and entry-level engineering roles.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5 md:mt-12">
            <Link href="/#projects" className="text-link text-lg md:text-xl">
              <span>Selected work</span>
              <ArrowUpRight size={20} strokeWidth={1.6} />
            </Link>
            <a
              href="/docs/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-lg md:text-xl"
            >
              <span>Resume</span>
              <FileText size={18} strokeWidth={1.6} />
            </a>
            <a href="mailto:momanyifredm@gmail.com" className="text-link text-lg md:text-xl">
              <span>Email</span>
              <ArrowUpRight size={20} strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: instant ? 0.3 : 0.8, delay: instant ? 0.1 : 1.4 }}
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
