'use client';

import React, { useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Calendar, CheckCircle2, ArrowRight, Sparkles, Layers, ArrowUpRight } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';
import TextReveal from '../ui/TextReveal';
import DecryptedText from '../ui/DecryptedText';
import ProjectModal from '../ui/ProjectModal';
import { PORTFOLIO_DATA, Project } from '@/data/portfolio';

export default function JourneySection() {
  const { journey, projects } = PORTFOLIO_DATA;
  const [activeYearFilter, setActiveYearFilter] = useState<'All' | '2025' | '2026'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  const filteredJourney = journey.filter((item) => {
    if (activeYearFilter === 'All') return true;
    return item.year === activeYearFilter;
  });

  const handleCardClick = (projectId?: string) => {
    if (!projectId) return;
    const found = projects.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  };

  return (
    <section id="journey" ref={containerRef} className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header & Year Stats */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-widest">
              <span className="w-8 h-px bg-violet-500/50" />
              <span>04 // YEAR COMPLETE PROJECT PROGRESSION</span>
            </div>
            <TextReveal
              text="CHRONOLOGICAL TECHNICAL JOURNEY"
              className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight"
            />
          </div>

          {/* Year Progression Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-white/[0.02] p-1.5 rounded-2xl border border-white/10">
            {(['All', '2025', '2026'] as const).map((year) => {
              const isActive = activeYearFilter === year;
              const count =
                year === 'All'
                  ? journey.length
                  : journey.filter((j) => j.year === year).length;

              return (
                <button
                  key={year}
                  onClick={() => setActiveYearFilter(year)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-2 transition-all duration-200 ${
                    isActive
                      ? 'bg-violet-600 text-white font-medium shadow-lg shadow-violet-600/30'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{year === 'All' ? 'Complete Journey' : `Year ${year}`}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-md text-[10px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white/5 text-violet-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Domain Evolution Flow Bar */}
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <span className="text-gray-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Progression Theme:</span>
          </span>
          <div className="flex flex-wrap items-center gap-2 text-gray-300">
            <span className="text-violet-400 font-semibold px-2 py-0.5 rounded bg-violet-500/10">Web Architecture</span>
            <ArrowRight className="w-3 h-3 text-gray-600" />
            <span className="text-blue-400 font-semibold px-2 py-0.5 rounded bg-blue-500/10">Android Native</span>
            <ArrowRight className="w-3 h-3 text-gray-600" />
            <span className="text-cyan-400 font-semibold px-2 py-0.5 rounded bg-cyan-500/10">NLP & Chatbots</span>
            <ArrowRight className="w-3 h-3 text-gray-600" />
            <span className="text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-500/10">Machine Learning</span>
            <ArrowRight className="w-3 h-3 text-gray-600" />
            <span className="text-amber-400 font-semibold px-2 py-0.5 rounded bg-amber-500/10">Predictive Modeling</span>
            <ArrowRight className="w-3 h-3 text-gray-600" />
            <span className="text-rose-400 font-semibold px-2 py-0.5 rounded bg-rose-500/10">Data Analytics & BI</span>
          </div>
        </div>

        {/* Dynamic Animated Scroll Timeline */}
        <div className="relative ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {/* Static Background Line */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10" />

          {/* Glowing Animated Progress Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-violet-500 via-blue-500 to-cyan-400 origin-top shadow-[0_0_12px_rgba(139,92,246,0.8)]"
          />

          {filteredJourney.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative group"
            >
              {/* Pulsing Interactive Node Ring */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-4 w-6 h-6 rounded-full bg-[#07070a] border-2 border-violet-500 flex items-center justify-center shadow-[0_0_16px_rgba(139,92,246,0.6)] group-hover:scale-125 transition-transform duration-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              </div>

              {/* Milestone Card */}
              <SpotlightCard
                onClick={() => handleCardClick(item.projectId)}
                className="p-6 sm:p-8 space-y-4 cursor-pointer hover:border-violet-500/40 transition-all"
                spotlightColor="rgba(139, 92, 246, 0.2)"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-violet-500/20 text-violet-300 border border-violet-500/30">
                      <DecryptedText text={`Year ${item.year}`} speed={30} />
                    </span>
                    <span className="text-xs font-mono text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {item.period}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/5 text-cyan-400 border border-white/10">
                      Theme: {item.theme}
                    </span>
                    <span className="flex items-center gap-1 text-emerald-400 text-xs font-mono">
                      <CheckCircle2 className="w-4 h-4" />
                      Completed
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl font-display font-semibold text-white group-hover:text-violet-400 transition-colors">
                    {item.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-violet-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0" />
                </div>

                <p className="text-sm text-gray-300 font-sans leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 border border-white/10 text-gray-300 group-hover:border-violet-500/30 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className="text-xs font-mono text-violet-400 font-medium group-hover:underline flex items-center gap-1">
                    View Project Breakdown →
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Specs Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
