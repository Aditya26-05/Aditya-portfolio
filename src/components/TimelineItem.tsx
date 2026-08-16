import { motion } from 'framer-motion';
import type { TimelineEntry } from '../data/timeline';

interface TimelineItemProps {
  entry: TimelineEntry;
  index: number;
  isLast: boolean;
  onClick?: (projectId: string) => void;
}

export function TimelineItem({ entry, index, isLast, onClick }: TimelineItemProps) {
  const directionColors = {
    earlier: 'bg-white/20',
    current: 'bg-white/40',
    focus: 'bg-white/70',
  };

  const directionLabels = {
    earlier: 'Earlier',
    current: 'Current Direction',
    focus: 'AI Focus',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative flex gap-6 md:gap-8"
    >
      {/* Timeline line and dot */}
      <div className="flex flex-col items-center">
        <div className={`w-2 h-2 rounded-full ${directionColors[entry.direction]} shrink-0 mt-2`} />
        {!isLast && (
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.15 + 0.3 }}
            className="w-px bg-gradient-to-b from-white/10 to-white/[0.03] flex-1 min-h-[80px]"
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-12">
        <span className="font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase">
          {directionLabels[entry.direction]}
        </span>
        <h3 className="text-lg md:text-xl font-light text-white mt-1 tracking-tight">
          {entry.phase}
        </h3>
        <h4
          className={`text-sm text-white/40 mt-1 ${onClick && entry.projectId ? 'cursor-pointer hover:text-white/60 transition-colors' : ''}`}
          onClick={() => onClick && entry.projectId && onClick(entry.projectId)}
          data-cursor={onClick && entry.projectId ? '' : undefined}
          data-cursor-label={onClick && entry.projectId ? 'VIEW' : undefined}
        >
          {entry.title}
        </h4>
        <p className="text-xs text-white/25 mt-2 leading-relaxed max-w-sm">
          {entry.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {entry.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[9px] tracking-[0.1em] text-white/20 px-2 py-0.5
                border border-white/[0.04] uppercase"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
