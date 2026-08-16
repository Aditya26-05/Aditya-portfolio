'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Database, Brain, Wrench, Layers } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';
import TextReveal from '../ui/TextReveal';
import DecryptedText from '../ui/DecryptedText';
import ScrollReveal from '../ui/ScrollReveal';
import { PORTFOLIO_DATA } from '@/data/portfolio';

const categoryIcons = [Code, Globe, Layers, Brain, Database, Wrench];

export default function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <ScrollReveal>
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-widest">
              <span className="w-8 h-px bg-violet-500/50" />
              <span>02 // TECHNICAL MATRIX</span>
            </div>
            <TextReveal
              text="LANGUAGES, FRAMEWORKS & AI ECOSYSTEM"
              className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight"
            />
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, idx) => {
            const IconComponent = categoryIcons[idx % categoryIcons.length];
            return (
              <ScrollReveal key={category.title} delay={idx * 0.08} direction="up" className="h-full">
                <SpotlightCard
                  className="flex flex-col justify-between h-full group"
                  spotlightColor="rgba(139, 92, 246, 0.18)"
                >
                  <div className="space-y-6">
                    {/* Category Title & Icon */}
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-display font-semibold text-white group-hover:text-violet-400 transition-colors">
                        <DecryptedText text={category.title} speed={25} />
                      </h3>
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-violet-400 group-hover:bg-violet-600/20 group-hover:border-violet-500/40 group-hover:scale-110 transition-all duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    <p className="text-xs font-sans text-gray-400 leading-relaxed">
                      {category.description}
                    </p>

                    {/* Badges Matrix */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="group/badge relative px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-violet-500/40 hover:scale-105 transition-all duration-300 flex items-center justify-between gap-2 interactive"
                        >
                          <span className="text-xs font-mono text-gray-200 group-hover/badge:text-white">
                            {skill.name}
                          </span>
                          <span className="text-[10px] font-mono text-violet-400/80 bg-violet-500/10 px-1.5 py-0.5 rounded group-hover/badge:bg-violet-500/20">
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                    <span>Category {idx + 1} of 6</span>
                    <span className="text-cyan-400">Active Proficiency</span>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
