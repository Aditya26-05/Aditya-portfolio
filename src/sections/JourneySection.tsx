import { SectionHeading } from '../components/SectionHeading';
import { TimelineItem } from '../components/TimelineItem';
import { timeline } from '../data/timeline';
import { projects } from '../data/projects';
import { useState } from 'react';
import { ProjectModal } from '../components/ProjectModal';
import type { Project } from '../data/projects';

export function JourneySection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleTimelineClick = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId);
    if (project) setSelectedProject(project);
  };

  return (
    <section id="journey" className="py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title="Project Journey"
          subtitle="From code to intelligence"
        />

        <div className="mt-8">
          {timeline.map((entry, index) => (
            <TimelineItem
              key={entry.id}
              entry={entry}
              index={index}
              isLast={index === timeline.length - 1}
              onClick={handleTimelineClick}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
