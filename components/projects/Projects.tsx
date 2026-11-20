'use client';

import { getFeaturedProjects } from '@/constants/projects';
import ProjectCard from '@/components/ui/ProjectCard';

const Projects = () => {
  const projects = getFeaturedProjects();
  return (
    <div className="mt-4 border-b border-white/10">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
};

export default Projects;
