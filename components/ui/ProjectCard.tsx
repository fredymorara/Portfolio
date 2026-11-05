'use client';

import Link from 'next/link';
import { ArrowUpRight, FileText } from 'lucide-react';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { getProjectCategories, Project, ProjectCategory } from '@/constants/projects';
import { motion } from 'framer-motion';
import { memo } from 'react';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: 'Web Apps',
  ai: 'AI',
  cloud: 'Cloud',
  fullstack: 'Full-Stack',
};

const ProjectActions = ({ project }: { project: Project }) => (
  <div className="flex items-center gap-3 flex-wrap">
    {project.links.live && (
      <Link
        href={project.links.live}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/80 transition-all duration-300 hover:border-transparent hover:bg-white hover:text-black active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
      >
        <ArrowUpRight size={14} />
        <span>Live</span>
      </Link>
    )}
    {project.links.github && (
      <Link
        href={project.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/80 transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
      >
        <GithubIcon size={14} />
        <span>GitHub</span>
      </Link>
    )}
    {project.hasDocumentation && (
      <Link
        href={`/work/${project.slug}`}
        className="flex min-h-11 items-center gap-2 rounded-full border border-accent-sunset-end/40 bg-accent-sunset-end/5 px-4 py-2 text-xs font-medium text-accent-sunset-end transition-all duration-300 hover:border-transparent hover:bg-accent-sunset-end hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
      >
        <FileText size={14} />
        <span>Case study</span>
      </Link>
    )}
  </div>
);

const ProjectCard = memo(function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const documentationHref = project.hasDocumentation ? `/work/${project.slug}` : undefined;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1], delay: (index % 4) * 0.05 }}
      aria-label={`Project: ${project.title}`}
      className="group relative flex flex-col lg:flex-row lg:items-start justify-between gap-8 py-8 md:py-12 border-b border-white/10 transition-all duration-700 bg-card-bg [content-visibility:auto] [contain-intrinsic-size:0_180px] hover:border-accent-sunset-end/20 hover:shadow-[0_4px_30px_rgba(221,36,118,0.05)] px-4 md:px-8"
    >
      {/* Left: Date, Title */}
      <div className="flex flex-col gap-3 lg:w-1/3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-Silkscreen text-xs text-white/75 uppercase tracking-widest group-hover:text-accent-sunset-start transition-colors duration-500">
            {project.date}
          </span>
          {getProjectCategories(project).map((category) => (
            <span key={category} className="rounded-md border border-accent-sunset-end/30 bg-accent-sunset-end/10 px-2.5 py-1 font-Silkscreen text-[10px] uppercase tracking-wider text-accent-sunset-end">
              {CATEGORY_LABELS[category]}
            </span>
          ))}
        </div>
        <h3 className="text-2xl md:text-4xl font-medium tracking-tight text-white/95 group-hover:text-white transition-colors duration-500">
          {documentationHref ? (
            <Link
              href={documentationHref}
              className="inline-flex items-center gap-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start rounded-md"
            >
              <span>{project.title}</span>
            </Link>
          ) : project.links.live ? (
            <Link
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start rounded-md"
            >
              <span>{project.title}</span>
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <span className="text-sm text-white/70 leading-relaxed">{project.subtitle}</span>

        {/* Action links for desktop */}
        <div className="hidden lg:block mt-6">
          <ProjectActions project={project} />
        </div>
      </div>

      {/* Right: Description + Stack */}
      <div className="flex flex-col gap-5 lg:w-1/2">
        <p className="text-white/80 text-base leading-relaxed group-hover:text-white/95 transition-colors duration-500">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-[10px] uppercase font-Silkscreen tracking-wider text-white/75 bg-white/5 rounded-md border border-white/10 group-hover:border-white/20 transition-colors duration-500"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action links for mobile */}
        <div className="block lg:hidden mt-2">
          <ProjectActions project={project} />
        </div>
      </div>
    </motion.article>
  );
});

export default ProjectCard;
