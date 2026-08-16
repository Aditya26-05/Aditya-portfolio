'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, CheckCircle, Calendar, MapPin } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';
import TextReveal from '../ui/TextReveal';
import BorderBeam from '../ui/BorderBeam';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function EducationSection() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-widest">
            <span className="w-8 h-px bg-violet-500/50" />
            <span>06 // ACADEMIC FOUNDATION</span>
          </div>
          <TextReveal
            text="EDUCATION & SPECIALIZATION"
            className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight"
          />
        </div>

        {/* Education Hero Card */}
        <SpotlightCard className="p-8 space-y-8 relative overflow-hidden" spotlightColor="rgba(139, 92, 246, 0.2)">
          <BorderBeam size={300} duration={12} colorFrom="#8b5cf6" colorTo="#3b82f6" />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-violet-500/10 border border-violet-500/20 text-violet-300">
                <GraduationCap className="w-4 h-4 text-violet-400" />
                <span>DEGREE PROGRAMME</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-display font-bold text-white">
                {education.degree}
              </h3>
              <p className="text-base text-gray-300 font-sans flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>{education.institution}</span>
              </p>
            </div>

            <div className="flex flex-col lg:items-end space-y-2">
              <span className="px-4 py-1.5 rounded-xl font-mono text-sm font-semibold bg-white/5 border border-white/10 text-violet-400 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {education.duration}
              </span>
              <span className="text-xs font-mono text-gray-500">Full-Time Undergraduate</span>
            </div>
          </div>

          {/* Honours Callout Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-violet-900/30 via-blue-900/20 to-transparent border border-violet-500/30 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-violet-500/20 text-violet-300 flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-display font-semibold text-white">
                {education.honours}
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                Comprehensive specialized track focusing on advanced Machine Learning architectures, Neural Networks, Natural Language Processing, and Computer Vision.
              </p>
            </div>
          </div>

          {/* Focus Pillars & Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3">
              <h4 className="text-xs font-mono text-violet-400 uppercase tracking-widest flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Academic Focus Areas
              </h4>
              <div className="flex flex-wrap gap-2">
                {education.focus.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl text-xs font-mono bg-white/5 border border-white/10 text-gray-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Curriculum Pillars
              </h4>
              <ul className="space-y-2 text-xs font-sans text-gray-300">
                {education.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
