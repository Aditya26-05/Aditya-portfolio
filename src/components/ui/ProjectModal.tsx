'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Calendar, Tag, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';
import { Project } from '@/data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#07070a]/85 backdrop-blur-xl"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring' as const, damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#0d0e15] border border-white/10 rounded-3xl shadow-2xl overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-violet-400 font-semibold px-2.5 py-1 rounded-md bg-violet-500/10 border border-violet-500/20">
                PROJECT {project.number}
              </span>
              <span className="text-xs font-mono text-gray-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {project.date}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors interactive"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Scroll Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 custom-scrollbar">
            {/* Title & Description */}
            <div>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="mt-3 text-base text-gray-300 leading-relaxed font-sans">
                {project.longDescription}
              </p>
            </div>

            {/* Demo Video or Screenshot Preview */}
            {project.videoUrl ? (
              <div className="space-y-2">
                <h3 className="text-xs font-mono text-violet-400 uppercase tracking-widest">
                  Demo Video
                </h3>
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50">
                  <video
                    src={project.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full max-h-[420px] object-contain"
                  />
                </div>
              </div>
            ) : project.previewImage ? (
              <div className="space-y-2">
                <h3 className="text-xs font-mono text-violet-400 uppercase tracking-widest">
                  Live Preview
                </h3>
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/50">
                  <img
                    src={project.previewImage}
                    alt={`${project.title} preview`}
                    className="w-full max-h-[420px] object-contain"
                  />
                </div>
              </div>
            ) : null}

            {/* Technologies Badges */}
            <div>
              <h3 className="text-xs font-mono text-violet-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <Cpu className="w-4 h-4" /> Tech Stack & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-semibold">
                  <ShieldAlert className="w-4 h-4" /> The Problem
                </div>
                <p className="text-sm text-gray-300 font-sans leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> The Solution
                </div>
                <p className="text-sm text-gray-300 font-sans leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-violet-400 uppercase tracking-widest flex items-center gap-1.5">
                <Tag className="w-4 h-4" /> Core Features & Architecture
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-gray-300 font-sans"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Footer CTA */}
          <div className="p-6 border-t border-white/10 bg-white/[0.02] flex items-center justify-between gap-4">
            <span className="text-xs font-mono text-gray-500">
              Status: <span className="text-emerald-400 font-medium">{project.status}</span>
            </span>

            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-mono text-white flex items-center gap-2 transition-colors interactive"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white flex items-center gap-2 transition-colors interactive"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
