import Projects from './Projects';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const ProjectsSection = () => {
  return (
    <section className="relative px-6 py-16 md:px-12 md:py-24 xl:px-20" id="projects" aria-label="Featured Projects">
      <div className="w-full">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-6">
            <h2 className="text-4xl font-medium tracking-tight md:text-6xl lg:text-7xl">
              Things I&apos;ve Built
            </h2>
            <p className="max-w-2xl text-lg text-white/60 md:text-xl">
              Deployed applications built while studying. Each one involved choosing a stack, solving a real problem, and getting it to a live URL. Browse the links if you want to see them running.
            </p>
          </div>
          <Link
            href="/work"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/75 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white focus-visible:border-accent-sunset-start md:self-auto"
          >
            <span>See all projects</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <Projects />

        <div className="mt-8 flex justify-start md:justify-end">
          <Link
            href="/work"
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/75 transition-all duration-300 hover:border-accent-sunset-start/50 hover:bg-white/10 hover:text-white focus-visible:border-accent-sunset-start"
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
