import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="absolute inset-0 overflow-y-auto"
            >
              <button
                onClick={onClose}
                className="fixed top-6 right-6 p-2 text-white/50 hover:text-white transition-colors duration-300 z-[101]"
                data-cursor
                aria-label="Close modal"
              >
                <X size={24} strokeWidth={1} />
              </button>

              <div className="max-w-4xl mx-auto px-6 py-20 min-h-screen">
                <div className="font-mono text-xs tracking-[0.3em] text-white/20 mb-2">
                  {project.number}
                </div>
                <div className="font-mono text-xs tracking-[0.15em] text-white/30 uppercase">
                  {project.category}
                </div>

                <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight mt-4">
                  {project.title}
                </h2>

                <div className="h-px bg-white/10 my-8" />

                <div className="grid md:grid-cols-2 gap-12">
                  {/* Left Column */}
                  <div>
                    <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                      Overview
                    </h3>
                    <p className="text-white/50 leading-relaxed mb-8 text-sm">
                      {project.longDescription}
                    </p>

                    {project.problem && (
                      <div className="mb-8">
                        <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                          Problem
                        </h3>
                        <p className="text-white/50 leading-relaxed text-sm">{project.problem}</p>
                      </div>
                    )}

                    {project.solution && (
                      <div className="mb-8">
                        <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                          Solution
                        </h3>
                        <p className="text-white/50 leading-relaxed text-sm">{project.solution}</p>
                      </div>
                    )}
                  </div>

                  {/* Right Column */}
                  <div>
                    <div className="mb-10">
                      <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                        Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] tracking-[0.1em] text-white/30 px-2.5 py-1
                              border border-white/[0.06] bg-white/[0.02] uppercase"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {project.features && project.features.length > 0 && (
                      <div className="mb-10">
                        <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                          Key Features
                        </h3>
                        <ul className="space-y-2">
                          {project.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-white/40">
                              <span className="text-white/15 mt-1.5 w-1 h-1 rounded-full bg-white/20 shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.developmentProcess && project.developmentProcess.length > 0 && (
                      <div className="mb-10">
                        <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                          Development Process
                        </h3>
                        <div className="space-y-3">
                          {project.developmentProcess.map((step, i) => (
                            <div key={i} className="flex gap-3">
                              <span className="font-mono text-[10px] text-white/15 mt-0.5 shrink-0">
                                {(i + 1).toString().padStart(2, '0')}
                              </span>
                              <p className="text-white/35 text-sm leading-relaxed">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-12 mb-16 grid md:grid-cols-2 gap-12">
                  {project.challenges && project.challenges.length > 0 && (
                    <div>
                      <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                        Challenges
                      </h3>
                      <ul className="space-y-2">
                        {project.challenges.map((challenge, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-white/40">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-white/20 shrink-0" />
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.futureImprovements && project.futureImprovements.length > 0 && (
                    <div>
                      <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                        Future Improvements
                      </h3>
                      <ul className="space-y-2">
                        {project.futureImprovements.map((improvement, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-white/40">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-white/20 shrink-0" />
                            {improvement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* AI Chatbot Preview */}
                {project.id === 'ai-personal-assistant' && (
                  <div className="mb-16">
                    <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                      Interactive Preview
                    </h3>
                    <div className="bg-white/[0.03] border border-white/[0.06] p-4 flex flex-col h-[360px]">
                      <div className="flex-1 overflow-y-auto space-y-4 p-4 flex flex-col">
                        <div className="self-end bg-white/[0.08] text-white/70 px-4 py-3 max-w-[80%] text-sm">
                          What can you help me with?
                        </div>
                        <div className="self-start bg-white/[0.04] text-white/60 px-4 py-3 max-w-[80%] text-sm leading-relaxed">
                          I can help with answering questions, providing information, and having contextual conversations. I use natural language processing to understand your queries and provide relevant responses.
                        </div>
                        <div className="self-end bg-white/[0.08] text-white/70 px-4 py-3 max-w-[80%] text-sm">
                          Tell me about machine learning
                        </div>
                        <div className="self-start bg-white/[0.04] text-white/60 px-4 py-3 max-w-[80%] text-sm leading-relaxed">
                          Machine learning is a subset of AI that enables systems to learn and improve from experience without being explicitly programmed...
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-white/[0.06]">
                        <div className="bg-white/[0.02] border border-white/[0.04] px-4 py-3 text-white/20 text-sm font-mono text-xs">
                          Type a message...
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Student Performance Bar Chart */}
                {project.id === 'student-performance-prediction' && (
                  <div className="mb-16">
                    <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                      Feature Importance Visualization
                    </h3>
                    <div className="bg-white/[0.03] border border-white/[0.06] p-8 h-[280px] flex items-end justify-around gap-3">
                      {[
                        { label: 'Study Hours', h: '75%' },
                        { label: 'Attendance', h: '60%' },
                        { label: 'Prev Grades', h: '85%' },
                        { label: 'Activities', h: '35%' },
                        { label: 'Sleep', h: '45%' },
                      ].map((bar, i) => (
                        <div key={i} className="flex flex-col items-center gap-3 flex-1 group">
                          <div
                            className="w-full max-w-[36px] bg-white/[0.08] group-hover:bg-white/[0.14] transition-colors duration-300"
                            style={{ height: bar.h }}
                          />
                          <span className="font-mono text-[8px] text-white/25 text-center uppercase tracking-wider leading-tight">
                            {bar.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* House Price Scatter Plot */}
                {project.id === 'house-price-prediction' && (
                  <div className="mb-16">
                    <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                      Price Prediction Visualization
                    </h3>
                    <div className="bg-white/[0.03] border border-white/[0.06] p-8 h-[280px] relative overflow-hidden">
                      {/* Axis labels */}
                      <span className="absolute bottom-2 right-4 font-mono text-[8px] text-white/15">
                        Square Footage →
                      </span>
                      <span className="absolute top-4 left-2 font-mono text-[8px] text-white/15 -rotate-90 origin-left">
                        Price →
                      </span>
                      {/* Scatter dots */}
                      {[
                        { x: 12, y: 78 }, { x: 18, y: 68 }, { x: 25, y: 62 },
                        { x: 30, y: 55 }, { x: 35, y: 50 }, { x: 40, y: 48 },
                        { x: 45, y: 42 }, { x: 50, y: 38 }, { x: 55, y: 35 },
                        { x: 60, y: 32 }, { x: 65, y: 28 }, { x: 70, y: 22 },
                        { x: 75, y: 20 }, { x: 80, y: 18 }, { x: 85, y: 15 },
                        { x: 22, y: 70 }, { x: 28, y: 58 }, { x: 48, y: 40 },
                        { x: 58, y: 30 }, { x: 72, y: 25 }, { x: 38, y: 52 },
                        { x: 62, y: 33 }, { x: 42, y: 46 }, { x: 52, y: 36 },
                      ].map((dot, i) => (
                        <div
                          key={i}
                          className="absolute w-1.5 h-1.5 bg-white/20 rounded-full"
                          style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
                        />
                      ))}
                      {/* Trend line */}
                      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                        <line x1="10%" y1="82%" x2="88%" y2="12%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Links */}
                <div className="flex gap-6 mt-8 pt-8 border-t border-white/[0.04]">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono text-xs text-white/40 hover:text-white/70
                        transition-colors uppercase tracking-[0.15em]"
                      data-cursor
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      View Source
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono text-xs text-white/40 hover:text-white/70
                        transition-colors uppercase tracking-[0.15em]"
                      data-cursor
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
