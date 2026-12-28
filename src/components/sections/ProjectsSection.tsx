'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Calendar, ExternalLink, Github } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';
import TextReveal from '../ui/TextReveal';
import ProjectModal from '../ui/ProjectModal';
import DecryptedText from '../ui/DecryptedText';
import BorderBeam from '../ui/BorderBeam';
import { PORTFOLIO_DATA, Project } from '@/data/portfolio';

export default function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-widest">
              <span className="w-8 h-px bg-violet-500/50" />
              <span>01 // FEATURED PROJECTS</span>
            </div>
            <TextReveal
              text="ENGINEERED PROJECTS & SYSTEMS"
              className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight"
            />
          </div>
        </div>

        {/* Projects Asymmetric Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={index % 3 === 0 ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <SpotlightCard
                  onClick={() => setSelectedProject(project)}
                  cursorData="project"
                  className="group cursor-pointer flex flex-col justify-between h-full space-y-6 relative overflow-hidden"
                  spotlightColor="rgba(139, 92, 246, 0.22)"
                >
                  {index === 0 && (
                    <BorderBeam size={250} duration={10} colorFrom="#8b5cf6" colorTo="#06b6d4" />
                  )}
                  <div className="space-y-4">
                    {/* Top Row: Number, Date, Category */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xl font-bold text-violet-400">
                          <DecryptedText text={project.number} speed={30} />
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                        <span className="font-mono text-xs text-gray-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-cyan-400" />
                          {project.date}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-violet-500/10 border border-violet-500/20 text-violet-300">
                        {project.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-violet-400 transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-6 h-6 text-gray-500 group-hover:text-violet-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 flex-shrink-0" />
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-300 font-sans leading-relaxed">
                      {project.description}
                    </p>

                    {/* Inline Demo Video or Live Preview */}
                    {project.videoUrl ? (
                      <div
                        className="rounded-xl overflow-hidden border border-white/10 bg-black/50"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <video
                          src={project.videoUrl}
                          controls
                          playsInline
                          preload="metadata"
                          className="w-full max-h-[300px] object-contain"
                        />
                      </div>
                    ) : project.previewImage ? (
                      <div className="rounded-xl overflow-hidden border border-white/10 bg-black/40">
                        <img
                          src={project.previewImage}
                          alt={`${project.title} preview`}
                          className="w-full max-h-[300px] object-cover object-top"
                        />
                      </div>
                    ) : null}
                  </div>

                  {/* Tech Tags & Direct Action Links */}
                  <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono bg-violet-600 hover:bg-violet-500 text-white inline-flex items-center gap-1.5 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                      <span className="text-xs font-mono text-violet-400 font-medium group-hover:underline ml-1">
                        Details →
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Specs Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
