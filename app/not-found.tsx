import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col justify-center px-6 pb-16 pt-28 md:px-12 md:pb-24 md:pt-36 xl:px-20">
      <span className="font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/60">
        404 / No signal
      </span>
      <h1 className="mt-6 max-w-[14ch] text-5xl font-medium leading-[1.05] tracking-[-0.05em] text-white text-balance md:text-7xl">
        Nothing at this address.
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60 text-pretty">
        The page you were looking for has moved or never existed. The work is
        still right where you left it.
      </p>
      <div className="mt-10 border-t border-white/10 pt-8">
        <Link href="/" className="text-link">
          <span>Back to the beginning</span>
          <ArrowLeft size={16} strokeWidth={1.6} />
        </Link>
      </div>
    </div>
  );
}
