'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainNavLinks } from '@/data/navigation';

interface NavLinksProps {
  isMobile?: boolean;
  onLinkClick?: () => void;
}

const NavLinks = ({ isMobile, onLinkClick }: NavLinksProps) => {
  const pathname = usePathname();

  const isActiveRoute = (href: string) => {
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      aria-label="Main navigation"
      className={`flex items-center ${isMobile ? 'flex-col gap-7 text-left' : 'gap-6 xl:gap-8'}`}
    >
      {mainNavLinks.map((link) => {
        const active = isActiveRoute(link.href);

        return (
          <Link
            key={link.label}
            onClick={onLinkClick}
            href={link.href}
            aria-current={active ? 'page' : undefined}
            className={
              isMobile
                ? `text-3xl font-medium tracking-tight transition-[color,transform] duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start ${
                    active ? 'text-white' : 'text-white/75 hover:text-white'
                  }`
                : `group relative py-2 font-Silkscreen text-xs uppercase tracking-[0.18em] transition-[color,transform] duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start ${
                    active ? 'text-white' : 'text-white/55 hover:text-white'
                  }`
            }
          >
            {link.label}
            {!isMobile && (
              <span
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-accent-sunset-start transition-transform duration-500 ease-cinema ${
                  active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavLinks;
