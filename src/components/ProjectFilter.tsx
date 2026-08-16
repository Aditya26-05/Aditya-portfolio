import { motion } from 'framer-motion';
import type { ProjectCategory } from '../data/projects';
import { projectCategories, projects } from '../data/projects';

interface ProjectFilterProps {
  activeFilter: ProjectCategory;
  onFilterChange: (filter: ProjectCategory) => void;
}

export function ProjectFilter({ activeFilter, onFilterChange }: ProjectFilterProps) {
  const getCount = (category: ProjectCategory) => {
    if (category === 'ALL') return projects.length;
    return projects.filter((p) => p.categoryTag.includes(category)).length;
  };

  return (
    <div className="flex flex-wrap gap-2 mb-12">
      {projectCategories.map((category) => (
        <button
          key={category}
          onClick={() => onFilterChange(category)}
          data-cursor
          className={`relative font-mono text-[10px] tracking-[0.15em] uppercase px-4 py-2.5
            border transition-all duration-300 ${
              activeFilter === category
                ? 'border-white/20 text-white bg-white/[0.06]'
                : 'border-white/[0.06] text-white/30 hover:text-white/60 hover:border-white/[0.1]'
            }`}
        >
          {category}
          <span className="ml-2 text-white/20">{getCount(category)}</span>
          {activeFilter === category && (
            <motion.div
              layoutId="activeFilter"
              className="absolute inset-0 border border-white/20"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
