import { motion } from 'framer-motion';
import type { Project } from '../data/projects';
import { TiltCard } from './TiltCard';
import { AnimatedBorder } from './AnimatedBorder';

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: (project: Project) => void;
}

export function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  const cardContent = (
    <div
      data-cursor
      data-cursor-label="VIEW"
      onClick={() => onClick(project)}
      className="relative h-full border border-white/[0.06] bg-white/[0.02] p-6 md:p-8 cursor-pointer
        transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04] group"
    >
      {/* Project number */}
      <div className="flex items-start justify-between mb-6">
        <span className="font-mono text-xs tracking-[0.2em] text-white/20 group-hover:text-white/40 transition-colors duration-500">
          {project.number}
        </span>
        <span className="font-mono text-[10px] tracking-[0.15em] text-white/30 uppercase">
          {project.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl md:text-2xl font-light text-white/80 mb-3 tracking-tight
        group-hover:text-white transition-colors duration-500">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-white/35 leading-relaxed mb-6 line-clamp-3 group-hover:text-white/45 transition-colors duration-500">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="font-mono text-[10px] tracking-[0.1em] text-white/25 px-2.5 py-1
              border border-white/[0.05] bg-white/[0.02] uppercase
              group-hover:border-white/[0.08] group-hover:text-white/35 transition-all duration-500"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* View details */}
      <div className="flex items-center justify-between pt-4 border-t border-white/[0.04]">
        <span className="font-mono text-[10px] tracking-[0.15em] text-white/25 uppercase
          group-hover:text-white/50 transition-colors duration-500">
          View Details
        </span>
        <motion.span
          className="text-white/15 group-hover:text-white/40 transition-colors duration-500"
          initial={false}
          animate={{ x: 0 }}
          whileHover={{ x: 4 }}
        >
          →
        </motion.span>
      </div>

      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-0 right-0 px-3 py-1.5 bg-white/[0.04]">
          <span className="font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-white/40 animate-pulse" />
            Featured
          </span>
        </div>
      )}

      {/* Hover gradient */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700
        bg-gradient-to-br from-blue-500/[0.02] via-transparent to-purple-500/[0.02] pointer-events-none" />
    </div>
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <TiltCard tiltAmount={4}>
        {project.featured ? (
          <AnimatedBorder>{cardContent}</AnimatedBorder>
        ) : (
          cardContent
        )}
      </TiltCard>
    </motion.div>
  );
}
