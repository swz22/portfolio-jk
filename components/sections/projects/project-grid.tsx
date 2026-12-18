'use client';

import { Project } from '@/types';
import { FeaturedProjectCard } from './featured-project-card';

interface ProjectGridProps {
  projects: Project[];
  onOpenModal: (project: Project) => void;
}

export function ProjectGrid({ projects, onOpenModal }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <FeaturedProjectCard
          key={project.id}
          project={project}
          index={index}
          onOpenModal={onOpenModal}
        />
      ))}
    </div>
  );
}
