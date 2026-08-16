import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { projects, type Project } from '../data/projects';
import { ProjectModal } from '../components/ProjectModal';
import { SectionHeading } from '../components/SectionHeading';

// Group projects by year
const byYear = projects.reduce<Record<string, Project[]>>((acc, p) => {
  if (!acc[p.year]) acc[p.year] = [];
  acc[p.year].push(p);
  return acc;
}, {});
const years = Object.keys(byYear).sort();

// Phase progression description
const phaseDescriptions: Record<string, string> = {
  '2023': 'Foundations — Python & Android',
  '2024': 'Data Science & Machine Learning',
  '2025': 'Analytics, AI & Intelligent Systems',
};

interface YearBadgeProps {
  year: string;
  isActive: boolean;
  onClick: () => void;
  index: number;
}

function YearBadge({ year, isActive, onClick, index }: YearBadgeProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onClick={onClick}
      className={`relative px-6 py-3 font-mono text-sm tracking-[0.2em] transition-all duration-300 ${
        isActive
          ? 'text-white'
          : 'text-white/25 hover:text-white/60'
      }`}
      data-cursor
    >
      {year}
      {isActive && (
        <motion.div
          layoutId="activeYear"
          className="absolute inset-0 border border-white/20 bg-white/[0.04]"
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}
    </motion.button>
  );
}

interface ProjectCardTimelineProps {
  project: Project;
  index: number;
  onClick: (p: Project) => void;
}

function ProjectCardTimeline({ project, index, onClick }: ProjectCardTimelineProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: index % 2 === 0 ? -40 : 40, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onClick(project)}
      data-cursor
      data-cursor-label="VIEW"
      className="relative cursor-pointer group"
    >
      {/* Card */}
      <div className={`relative border bg-white/[0.02] p-6 transition-all duration-500
        ${hovered ? 'border-white/[0.14] bg-white/[0.04]' : 'border-white/[0.06]'}`}>

        {/* Top row */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            {/* Phase dot */}
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: project.phaseColor }}
              animate={{ scale: hovered ? [1, 1.4, 1] : 1 }}
              transition={{ duration: 0.4 }}
            />
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/25 uppercase">
              {project.phase}
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.15em] text-white/15">
            {project.number}
          </span>
        </div>

        {/* Title */}
        <h3 className={`text-lg md:text-xl font-light tracking-tight mb-2 transition-colors duration-300
          ${hovered ? 'text-white' : 'text-white/80'}`}>
          {project.title}
        </h3>

        {/* Category */}
        <p className="font-mono text-[10px] tracking-[0.15em] text-white/30 uppercase mb-3">
          {project.category}
        </p>

        {/* Description */}
        <p className={`text-sm leading-relaxed mb-5 transition-colors duration-300
          ${hovered ? 'text-white/45' : 'text-white/30'}`}>
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[9px] tracking-[0.1em] text-white/20 px-2 py-0.5 border border-white/[0.05] uppercase"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Arrow */}
        <motion.div
          className="absolute bottom-6 right-6 font-mono text-white/15 text-sm"
          animate={{ x: hovered ? 4 : 0, opacity: hovered ? 0.6 : 0.2 }}
          transition={{ duration: 0.2 }}
        >
          →
        </motion.div>

        {/* Featured marker */}
        {project.featured && (
          <div className="absolute -top-px left-8 right-8 h-px bg-white/20" />
        )}

        {/* Hover glow */}
        <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500
          bg-gradient-to-br from-white/[0.015] via-transparent to-white/[0.005]
          ${hovered ? 'opacity-100' : 'opacity-0'}`} />
      </div>
    </motion.div>
  );
}

export function YearTimelineSection() {
  const [activeYear, setActiveYear] = useState(years[0]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 0.6], ['0%', '100%']);

  const activeProjects = byYear[activeYear] ?? [];

  return (
    <section id="timeline" ref={sectionRef} className="py-32 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Project Timeline"
          subtitle="Year by year progression"
        />

        {/* Year selector */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {years.map((year, i) => (
            <YearBadge
              key={year}
              year={year}
              isActive={activeYear === year}
              onClick={() => setActiveYear(year)}
              index={i}
            />
          ))}
        </div>

        {/* Phase label */}
        <AnimatePresence mode="wait">
          <motion.p
            key={activeYear}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="font-mono text-xs tracking-[0.2em] text-white/25 mb-12 uppercase"
          >
            {phaseDescriptions[activeYear]}
          </motion.p>
        </AnimatePresence>

        {/* Main layout: vertical scroll line + project cards */}
        <div className="relative flex gap-10 md:gap-16">

          {/* Left: animated vertical timeline line */}
          <div className="hidden md:flex flex-col items-center pt-2">
            {/* Track */}
            <div className="relative w-px bg-white/[0.04] flex-1 min-h-[400px]">
              {/* Animated fill */}
              <motion.div
                className="absolute top-0 left-0 w-full bg-white/20 origin-top"
                style={{ height: lineHeight }}
              />
              {/* Year nodes */}
              {years.map((year, i) => (
                <button
                  key={year}
                  onClick={() => setActiveYear(year)}
                  className="absolute left-1/2 -translate-x-1/2 group flex flex-col items-center"
                  style={{ top: `${(i / (years.length - 1)) * 100}%` }}
                  data-cursor
                >
                  <motion.div
                    className={`w-3 h-3 rounded-full border transition-all duration-500 ${
                      activeYear === year
                        ? 'border-white bg-white scale-125'
                        : 'border-white/20 bg-transparent group-hover:border-white/40'
                    }`}
                  />
                  <span className={`absolute left-5 font-mono text-[10px] tracking-wider whitespace-nowrap transition-colors duration-300
                    ${activeYear === year ? 'text-white/60' : 'text-white/15 group-hover:text-white/30'}`}>
                    {year}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: project cards grid */}
          <div className="flex-1">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeYear}
                className="grid sm:grid-cols-2 gap-4"
              >
                {activeProjects.map((project, i) => (
                  <ProjectCardTimeline
                    key={project.id}
                    project={project}
                    index={i}
                    onClick={setSelectedProject}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Year count */}
            <motion.div
              key={activeYear + '-count'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex items-center gap-3"
            >
              <div className="h-px flex-1 bg-white/[0.04]" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-white/20">
                {activeProjects.length} project{activeProjects.length !== 1 ? 's' : ''} in {activeYear}
              </span>
            </motion.div>
          </div>
        </div>

        {/* All years overview strip at bottom */}
        <div className="mt-20 pt-8 border-t border-white/[0.04]">
          <p className="font-mono text-[10px] tracking-[0.25em] text-white/20 mb-6 uppercase">
            Full Journey Overview
          </p>
          <div className="relative flex items-center">
            {/* Connecting line */}
            <div className="absolute left-0 right-0 h-px bg-white/[0.06]" />
            <div className="relative w-full flex justify-between">
              {years.map((year, yi) => (
                <div key={year} className="flex flex-col items-center gap-3">
                  {/* Projects dots for this year */}
                  <div className="flex flex-col gap-1 mb-3">
                    {byYear[year].map((_, pi) => (
                      <motion.div
                        key={pi}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: yi * 0.2 + pi * 0.1 }}
                        className={`w-1.5 h-1.5 rounded-full ${
                          activeYear === year ? 'bg-white/60' : 'bg-white/15'
                        } transition-colors duration-300`}
                      />
                    ))}
                  </div>

                  {/* Year node on line */}
                  <motion.button
                    onClick={() => setActiveYear(year)}
                    whileHover={{ scale: 1.3 }}
                    className={`relative z-10 w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                      activeYear === year
                        ? 'border-white bg-white'
                        : 'border-white/25 bg-black hover:border-white/50'
                    }`}
                    data-cursor
                  />

                  {/* Year label */}
                  <span className={`font-mono text-[10px] tracking-wider transition-colors duration-300 ${
                    activeYear === year ? 'text-white/60' : 'text-white/20'
                  }`}>
                    {year}
                  </span>

                  {/* Phase label */}
                  <span className="font-mono text-[8px] tracking-wider text-white/12 text-center max-w-[80px] leading-tight">
                    {byYear[year][0].phase}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
