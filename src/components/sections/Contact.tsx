'use client';

import { contacts } from '@/data/contacts';
import Link from 'next/link';
import { ArrowUpRight, Mail, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const icons = [Linkedin, Mail];

const Contact = () => {
  return (
    <section
      className="relative overflow-hidden border-t border-white/10 bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="contact"
      aria-label="Contact Fredrick"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-sunset-start to-transparent opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent-sunset-end/[0.06] blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-90px' }}
        transition={{ duration: 0.75, ease: EASE }}
        className="relative mx-auto grid w-full max-w-[1400px] gap-14 lg:grid-cols-2 lg:gap-24"
      >
        <div>
          <h2 className="text-5xl font-medium leading-[0.95] tracking-[-0.055em] text-white md:text-7xl lg:text-[5.5rem]">
            Open to
            <br />
            <span className="text-gradient-sunset">opportunities.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-white/60">
            I&apos;m looking for an entry-level or junior role on an engineering team.
            If my work fits what you&apos;re building, reach out by email or LinkedIn.
          </p>
        </div>

        <div className="flex flex-col justify-end border-t border-white/10">
          {contacts.map((contact, index) => {
            const Icon = icons[index] ?? ArrowUpRight;
            return (
              <Link
                key={contact.id}
                href={contact.path}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 border-b border-white/10 py-7 transition-[border-color,transform] duration-200 hover:border-white/30 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
              >
                <span className="flex items-center gap-5">
                  <Icon size={20} strokeWidth={1.4} className="text-white/40 transition-colors duration-500 group-hover:text-accent-sunset-start" />
                  <span>
                    <span className="block text-2xl font-medium tracking-tight text-white/85 transition-colors duration-300 group-hover:text-white md:text-3xl">
                      {contact.title}
                    </span>
                    <span className="mt-1 block text-sm text-white/50">{contact.description}</span>
                  </span>
                </span>
                <ArrowUpRight
                  size={22}
                  strokeWidth={1.4}
                  className="shrink-0 text-white/40 transition-[transform,color] duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-sunset-start"
                />
              </Link>
            );
          })}
          <a
            href="/docs/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link mt-8 self-start text-base"
          >
            <span>View resume</span>
            <ArrowUpRight size={18} strokeWidth={1.6} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
