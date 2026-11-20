import Link from 'next/link';

const Logo = () => {
  return (
    <Link
      href="/"
      className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
    >
      <span className="h-2 w-2 bg-accent-sunset-start transition-shadow duration-500 group-hover:shadow-[0_0_12px_var(--accent-glow-strong)]" />
      <span className="font-Silkscreen text-xs uppercase tracking-[0.22em] text-white/90 transition-colors group-hover:text-white">
        FM / Portfolio
      </span>
    </Link>
  );
};
export default Logo;
