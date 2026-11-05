import Projects from './Projects';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const ProjectsSection = () => {
  return (
    <section className="relative px-6 py-16 md:px-12 md:py-24 xl:px-20" id="projects" aria-label="Featured Projects">
      <div className="w-full">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-6">
            <h2 className="text-4xl font-medium tracking-tight md:text-6xl lg:text-7xl text-white/95">
              Things I&apos;ve Built
            </h2>
            <p className="max-w-2xl text-lg text-white/70 md:text-xl">
              Deployed applications built while studying. Each one involved choosing a stack, solving a real problem, and getting it to a live URL.
            </p>
          </div>
          {/* Header Action: primary entry on desktop/tablet */}
          <Link
            href="/work"
            className="group hidden md:inline-flex shrink-0 items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
          >
            <span>See all projects</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <Projects />

        {/* Mobile Action: natural next step after browsing featured cards */}
        <div className="mt-8 flex justify-start md:hidden">
          <Link
            href="/work"
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
          >
            <span>See all projects</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
