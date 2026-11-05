import Image from 'next/image';
import Link from 'next/link';

interface NavIconsProps {
  isMobile?: boolean;
}

const NavIcons = ({ isMobile }: NavIconsProps) => {
  return (
    <nav aria-label="Social links" className={`flex items-center ${isMobile ? 'flex-col gap-8' : 'gap-4 md:gap-8'}`}>
      <Link
        href="https://github.com/fredymorara/"
        className="group flex items-center justify-center gap-x-3"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          src="/github.svg"
          alt="Link to Fredrick M. Morara's gitHub profile"
          width={isMobile ? 32 : 25}
          height={isMobile ? 32 : 25}
          className="opacity-80 transition group-hover:opacity-100"
        />
      </Link>
      <Link
        href="https://www.linkedin.com/in/freddymorara/"
        className="group flex items-center justify-center gap-x-3"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          src="/linkedin.svg"
          alt="Link to Fredrick M. Morara's linkedin profile"
          width={isMobile ? 36 : 28}    
          height={isMobile ? 36 : 28}
          className="opacity-80 transition group-hover:opacity-100"
        />
      </Link>
    </nav>
  );
};
export default NavIcons;
