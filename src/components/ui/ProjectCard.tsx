'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, FileText, Github } from 'lucide-react';
import { getProjectCategories, Project, ProjectCategory } from '@/data/projects';
import { motion } from 'framer-motion';
import { memo } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: 'Web',
  ai: 'AI',
  cloud: 'Cloud',
  fullstack: 'Full-stack',
};

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      {project.links.live && (
        <a
          href={project.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link text-sm"
        >
          <span>Live site</span>
          <ArrowUpRight size={16} strokeWidth={1.6} />
        </a>
      )}
      {project.links.github && (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link text-sm"
        >
          <span>Source</span>
          <Github size={15} strokeWidth={1.6} />
        </a>
      )}
      {project.hasDocumentation && (
        <Link href={`/work/${project.slug}`} className="text-link text-sm">
          <span>Case study</span>
          <FileText size={15} strokeWidth={1.6} />
        </Link>
      )}
    </div>
  );
}

const ProjectCard = memo(function ProjectCard({
  project,
  index = 0,
  headingLevel = 'h3',
}: {
  project: Project;
  index?: number;
  /** h2 on the /work listing (no h2 section heading); h3 inside a home section. */
  headingLevel?: 'h2' | 'h3';
}) {
  const flipped = index % 2 === 1;
  const documentationHref = project.hasDocumentation ? `/work/${project.slug}` : undefined;
  const Heading = headingLevel;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, ease: EASE }}
      className="group relative grid gap-8 border-t border-white/10 py-12 md:grid-cols-2 md:items-center md:gap-14 md:py-16"
    >
      <div className={flipped ? 'md:order-2' : ''}>
        {documentationHref ? (
          <Link
            href={documentationHref}
            aria-label={`Read ${project.title} case study`}
            className="relative block aspect-[16/10] overflow-hidden border border-white/10 bg-card-bg transition-[border-color,transform] duration-300 hover:border-white/30 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
          >
            {project.screenshot ? (
              <Image
                src={project.screenshot}
                alt={`${project.title} interface`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top opacity-85 transition-[transform,opacity] duration-700 ease-cinema group-hover:scale-[1.03] group-hover:opacity-100"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
                <span className="font-Silkscreen text-xs uppercase tracking-[0.3em] text-white/60">
                  System / {project.category}
                </span>
                <span className="max-w-[12ch] text-2xl font-medium leading-tight tracking-tight text-white/85 md:text-4xl">
                  {project.title}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-accent-sunset-start via-accent-sunset-end to-transparent"
                />
              </div>
            )}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-70"
            />
          </Link>
        ) : (
          <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-card-bg">
            {project.screenshot ? (
              <Image
                src={project.screenshot}
                alt={`${project.title} interface`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top opacity-85 transition-[transform,opacity] duration-700 ease-cinema group-hover:scale-[1.03] group-hover:opacity-100"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
                <span className="font-Silkscreen text-xs uppercase tracking-[0.3em] text-white/60">
                  System / {project.category}
                </span>
                <span className="max-w-[12ch] text-2xl font-medium leading-tight tracking-tight text-white/85 md:text-4xl">
                  {project.title}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-accent-sunset-start via-accent-sunset-end to-transparent"
                />
              </div>
            )}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-70"
            />
          </div>
        )}
      </div>

      <div className={flipped ? 'md:order-1' : ''}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-Silkscreen text-xs uppercase tracking-[0.2em] text-white/50">
          <span>{project.date}</span>
          <span className="h-1 w-1 rounded-full bg-accent-sunset-start" />
          {getProjectCategories(project).map((category) => (
            <span key={category}>{CATEGORY_LABELS[category]}</span>
          ))}
        </div>

        <Heading className="mt-5 text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">
          {documentationHref ? (
            <Link
              href={documentationHref}
              className="transition-colors duration-300 hover:text-accent-sunset-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </Heading>
        <p className="mt-2 text-base text-white/55 text-pretty">{project.subtitle}</p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 text-pretty">
          {project.description}
        </p>

        {/* A stack list is prose, not a label: Outfit body at 14px, never stretched Silkscreen. */}
        <p className="mt-6 text-sm leading-relaxed text-white/60 text-pretty">
          {project.stack.slice(0, 4).join(' · ')}
          {project.stack.length > 4 && (
            <span className="text-white/55"> · +{project.stack.length - 4} more</span>
          )}
        </p>

        <div className="mt-8">
          <ProjectActions project={project} />
        </div>
      </div>
    </motion.article>
  );
});

export default ProjectCard;
