'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Sparkles, CheckCircle } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';
import TextReveal from '../ui/TextReveal';
import ScrollReveal from '../ui/ScrollReveal';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function AboutSection() {
  const { personal, stats } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <ScrollReveal>
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-widest">
              <span className="w-8 h-px bg-violet-500/50" />
              <span>01 // BACKGROUND & IDENTITY</span>
            </div>
            <TextReveal
              text="ENGINEERING INTELLIGENCE & DIGITAL SOLUTIONS"
              className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight"
            />
          </div>
        </ScrollReveal>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Bio Card */}
          <ScrollReveal direction="left" className="lg:col-span-7 flex flex-col h-full">
            <SpotlightCard className="flex flex-col justify-between space-y-6 h-full">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-violet-600/10 border border-violet-500/20 text-violet-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-white">
                    Aditya Raghuvanshi
                  </h3>
                  <p className="text-xs font-mono text-violet-400">
                    B.Tech Information Technology Student
                  </p>
                </div>
              </div>

              <p className="text-base text-gray-300 font-sans leading-relaxed">
                I am a passionate B.Tech Information Technology student at{' '}
                <strong className="text-white font-medium">
                  {personal.institution}
                </strong>{' '}
                ({personal.duration}). My academic trajectory is paired with an{' '}
                <span className="text-violet-400 font-mono text-sm">
                  {personal.honours}
                </span>
                .
              </p>

              <p className="text-sm text-gray-400 font-sans leading-relaxed">
                Focused on closing the gap between raw data, intelligent algorithms, and real-world application architectures. From native Android utility systems to predictive Machine Learning models and analytics dashboards, I strive for high interaction quality and clean codebase structure.
              </p>

              {/* Interests Grid */}
              <div className="pt-2">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">
                  Core Fields of Interest
                </h4>
                <div className="flex flex-wrap gap-2">
                  {personal.focusAreas.map((interest) => (
                    <span
                      key={interest}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-gray-200"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Verification Footer */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-500">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle className="w-4 h-4" /> Verified Academic Track
              </span>
              <span>Sanitized & Factual</span>
            </div>
          </SpotlightCard>
        </ScrollReveal>

          {/* Stats & Key Details Card */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1} direction="up" className="h-full">
                <SpotlightCard
                  className="flex flex-col justify-center p-6 text-center space-y-2 h-full"
                  spotlightColor="rgba(59, 130, 246, 0.15)"
                >
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                    {item.value}
                    {item.suffix}
                  </div>
                  <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                    {item.label}
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}

            {/* Honours Callout */}
            <ScrollReveal delay={0.4} direction="up" className="sm:col-span-2">
              <SpotlightCard className="p-6 flex items-start gap-4 h-full">
                <div className="p-3 rounded-2xl bg-cyan-600/10 border border-cyan-500/20 text-cyan-400 flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-display font-semibold text-white">
                    Scholars' Double-Degree Programme
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    Honours in Artificial Intelligence & Machine Learning concurrent with B.Tech IT degree curriculum.
                  </p>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
