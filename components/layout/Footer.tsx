import Link from 'next/link';
import Image from 'next/image';
import Logo from './Logo';

import { socialLinks } from '@/constants/contacts';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-32 flex flex-col gap-20">
        
        {/* Top Split */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-12">
          <div className="flex flex-col gap-6">
            <Logo />
            <p className="text-white/70 max-w-sm text-sm leading-relaxed">
              Crafting premium digital experiences through robust engineering and precise design.
            </p>
          </div>

          <nav aria-label="Portfolio pages" className="flex flex-col gap-6">
            <h3 className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/70">Explore</h3>
            <div className="flex gap-4 text-sm text-white/75">
              <Link href="/work" className="py-2 px-3 -ml-3 rounded-md transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start">Projects</Link>
              <Link href="/certificates" className="py-2 px-3 rounded-md transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start">Certificates</Link>
            </div>
          </nav>

          <nav aria-label="Social media links" className="flex flex-col gap-6">
            <h3 className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/70">Connect</h3>
            <ul className="flex gap-4">
              {socialLinks.map((socialLink) => (
                <li key={socialLink.id}>
                  <Link 
                    href={socialLink.path} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 min-h-12 min-w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-all duration-300 hover:bg-white hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start group"
                  >
                    <Image
                      src={socialLink.icon}
                      alt={socialLink.alt}
                      width={20}
                      height={20}
                      className="opacity-75 transition-all duration-300 group-hover:invert group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Split */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10 text-sm text-white/65">
          <p>© {currentYear} Fredrick M. Morara. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="mailto:momanyifredm@gmail.com" className="py-1.5 px-2 rounded-md hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start">Email</Link>
            <Link href="/llms.txt" className="py-1.5 px-2 rounded-md hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start">llms.txt</Link>
          </div>
        </div>
      </div>

      {/* Massive Background Typography */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center pointer-events-none opacity-[0.09] select-none overflow-hidden" aria-hidden="true">
        <span className="text-[15vw] font-bold tracking-tighter whitespace-nowrap leading-none translate-y-1/4">
          MORARA
        </span>
      </div>
    </footer>
  );
};

export default Footer;
