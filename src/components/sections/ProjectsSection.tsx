'use client';

import Projects from './Projects';
import SectionHeader from '@/components/ui/SectionHeader';
import { projects } from '@/data/projects';

const ProjectsSection = () => {
  return (
    <section
      className="relative bg-background/30 px-6 py-20 md:px-12 md:py-28 xl:px-20"
      id="projects"
      aria-label="Selected projects"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <SectionHeader
          title="Selected work"
          description="Selected software projects across full-stack products, AI agents, and cloud systems, with the architecture and decisions behind each."
          action={{ label: `All ${projects.length} projects`, href: '/work' }}
          headlineClassName="text-4xl font-medium leading-none tracking-[-0.05em] text-white md:text-7xl"
        />

        <Projects />
      </div>
    </section>
  );
};

export default ProjectsSection;
