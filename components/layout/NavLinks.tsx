import Link from 'next/link';
import { mainNavLinks } from '@/constants/navigation';

interface NavLinksProps {
  isMobile?: boolean;
  onLinkClick?: () => void;
}

const NavLinks = ({ isMobile, onLinkClick }: NavLinksProps) => {
  return (
    <nav
      aria-label="Main navigation"
      className={`flex items-center ${isMobile ? 'flex-col gap-7 text-left' : 'gap-6 xl:gap-8'}`}
    >
      {mainNavLinks.map((link) => (
        <Link
          key={link.label}
          onClick={onLinkClick}
          href={link.href}
          className={
            isMobile
              ? 'text-3xl font-medium tracking-tight text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start'
              : 'group relative py-2 font-Silkscreen text-xs uppercase tracking-[0.18em] text-white/55 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start'
          }
        >
          {link.label}
          {!isMobile && (
            <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent-sunset-start transition-transform duration-500 ease-cinema group-hover:scale-x-100" />
          )}
        </Link>
      ))}
    </nav>
  );
};

export default NavLinks;
