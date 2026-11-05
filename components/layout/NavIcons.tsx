import Image from 'next/image';
import Link from 'next/link';

interface NavIconsProps {
  isMobile?: boolean;
}

const NavIcons = ({ isMobile }: NavIconsProps) => {
  return (
    <nav aria-label="Social links" className={`flex items-center ${isMobile ? 'flex-col gap-8' : 'gap-2 md:gap-4'}`}>
      <Link
        href="https://github.com/fredymorara/"
        className="group flex min-h-11 min-w-11 items-center justify-center rounded-full p-2 transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fredrick M. Morara on GitHub"
      >
        <Image
          src="/github.svg"
          alt=""
          width={isMobile ? 32 : 24}
          height={isMobile ? 32 : 24}
          className="opacity-80 transition group-hover:opacity-100"
        />
      </Link>
      <Link
        href="https://www.linkedin.com/in/freddymorara/"
        className="group flex min-h-11 min-w-11 items-center justify-center rounded-full p-2 transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fredrick M. Morara on LinkedIn"
      >
        <Image
          src="/linkedin.svg"
          alt=""
          width={isMobile ? 36 : 26}
          height={isMobile ? 36 : 26}
          className="opacity-80 transition group-hover:opacity-100"
        />
      </Link>
    </nav>
  );
};

export default NavIcons;
