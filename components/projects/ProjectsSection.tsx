import Projects from './Projects';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const ProjectsSection = () => {
  return (
    <section className="relative px-6 py-16 md:px-12 md:py-24 xl:px-20" id="projects" aria-label="Featured Projects">
      <div className="w-full">
        <div className="mb-12 space-y-6">
          <h2 className="text-4xl font-medium tracking-tight md:text-6xl lg:text-7xl">
            Things I&apos;ve Built
          </h2>
          <p className="max-w-2xl text-lg text-white/60 md:text-xl">
            Deployed applications built while studying. Each one involved choosing a stack, solving a real problem, and getting it to a live URL. Browse the links if you want to see them running.
          </p>
        </div>

        <Projects />

        <div className="mt-10 flex justify-end">
          <Link
            href="/work"
            className="flex items-center gap-2 p-3 -mr-3 text-sm text-white/60 hover:text-white transition-colors duration-300 group"
          >
            <span>See all projects</span>
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
export default ProjectsSection;
