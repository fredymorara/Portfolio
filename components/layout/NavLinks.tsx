import Link from 'next/link';

interface NavLinksProps {
  isMobile?: boolean;
  onLinkClick?: () => void;
}

const NavLinks = ({ isMobile, onLinkClick }: NavLinksProps) => {
  const cls = `transition-all duration-200 p-2 rounded-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start ${
    isMobile
      ? 'hover:text-accent-sunset-end text-white/80 active:text-accent-sunset-start'
      : 'text-white/70 hover:text-white md:-m-2'
  }`;
  const containerCls = `flex ${
    isMobile
      ? 'flex-col gap-10 text-4xl font-medium tracking-tight text-white/80'
      : 'flex-col md:flex-row gap-6 md:gap-8 font-medium text-xs uppercase tracking-widest text-white/70'
  } items-center`;

  return (
    <nav aria-label="Main navigation" className={containerCls}>
      <Link onClick={onLinkClick} className={cls} href="/work">Projects</Link>
      <Link onClick={onLinkClick} className={cls} href="/#stack">Stack</Link>
      <Link onClick={onLinkClick} className={cls} href="/certificates">Certificates</Link>
      <Link onClick={onLinkClick} className={cls} href="/#about">About</Link>
      <Link onClick={onLinkClick} className={cls} href="/#contact">Contact</Link>
    </nav>
  );
};

export default NavLinks;
