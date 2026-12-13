import Link from 'next/link';
import { navSocialLinks } from '@/data/navigation';

interface NavIconsProps {
  isMobile?: boolean;
  onLinkClick?: () => void;
}

const NavIcons = ({ isMobile, onLinkClick }: NavIconsProps) => {
  return (
    <nav
      aria-label="Social links"
      className={`flex items-center ${isMobile ? 'flex-col gap-7' : 'gap-7'}`}
    >
      {navSocialLinks.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onLinkClick}
          className={`font-Silkscreen uppercase tracking-[0.18em] text-white/55 transition-[color,transform] duration-200 hover:text-accent-sunset-start active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start ${
            isMobile
              ? 'inline-flex min-h-11 min-w-11 items-center justify-center text-sm'
              : 'text-xs'
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

export default NavIcons;
