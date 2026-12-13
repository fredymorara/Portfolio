import Link from 'next/link';
import Logo from './Logo';
import { socialLinks } from '@/data/contacts';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-background">
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-28 xl:px-20">
        <div className="flex flex-col gap-16 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-6">
            <Logo />
            <p className="max-w-sm text-base leading-relaxed text-white/50">
              Full-stack web applications and applied AI. Based in Kenya, open to
              remote and on-site engineering roles.
            </p>
          </div>

          <nav aria-label="Portfolio pages" className="flex flex-col gap-5">
            <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60">
              Explore
            </span>
            <Link href="/work" className="text-link text-base">
              <span>Projects</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
            <Link href="/education" className="text-link text-base">
              <span>Education</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
            <Link href="/certificates" className="text-link text-base">
              <span>Certificates</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </nav>

          <nav aria-label="Social media links" className="flex flex-col gap-5">
            <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60">
              Connect
            </span>
            {socialLinks.map((socialLink) => (
              <a
                key={socialLink.id}
                href={socialLink.path}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-base"
              >
                <span>{socialLink.id}</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-5 border-t border-white/10 pt-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} Fredrick M. Morara.</p>
          <div className="flex gap-8">
            <Link href="mailto:momanyifredm@gmail.com" className="transition-colors hover:text-white">
              Email
            </Link>
            <Link href="/llms.txt" className="transition-colors hover:text-white">
              llms.txt
            </Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden opacity-[0.07] select-none"
      >
        <span className="translate-y-1/4 whitespace-nowrap text-[15vw] font-semibold leading-none tracking-[-0.06em]">
          MORARA
        </span>
      </div>
    </footer>
  );
};

export default Footer;
