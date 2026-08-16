'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Github, FileText, Sparkles, Code2, Brain } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import TextReveal from '../ui/TextReveal';
import ShinyText from '../ui/ShinyText';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function HeroSection() {
  const { personal } = PORTFOLIO_DATA;
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="max-w-5xl mx-auto text-center z-10 flex flex-col items-center space-y-8 will-change-transform"
      >
        {/* Status Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-lg hover:border-violet-500/30 transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-mono tracking-wide">
            <ShinyText text="Available for Engineering Roles & AI/ML Collaborations" speed={4} />
          </span>
        </motion.div>

        {/* Name Headline */}
        <div className="space-y-3">
          <TextReveal
            text={personal.name}
            className="text-4xl sm:text-6xl md:text-8xl font-display font-extrabold tracking-tight text-white uppercase text-glow-lg"
            delay={0.1}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-2xl font-mono text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 font-medium tracking-wide"
          >
            {personal.role}
          </motion.p>
        </div>

        {/* Sub-quote Tagline */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-2xl text-base sm:text-lg text-gray-400 font-sans leading-relaxed italic border-l-2 border-violet-500/40 pl-4 py-1"
        >
          "{personal.tagline}"
        </motion.blockquote>

        {/* CTAs Button Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <a href="#projects">
            <MagneticButton className="px-7 py-3.5 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-mono text-sm tracking-wide shadow-xl shadow-violet-600/30 gap-2 font-semibold">
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </MagneticButton>
          </a>

          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagneticButton className="px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 hover:text-white font-mono text-sm gap-2 hover:border-violet-500/40">
              <Github className="w-4 h-4 text-violet-400" />
              <span>GitHub</span>
            </MagneticButton>
          </a>

          <a
            href={personal.socials.resume}
            target="_blank"
            download
            rel="noopener noreferrer"
          >
            <MagneticButton className="px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 hover:text-white font-mono text-sm gap-2 hover:border-cyan-500/40">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Download Resume</span>
            </MagneticButton>
          </a>
        </motion.div>

        {/* Key Focus Highlights Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pt-10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-gray-400"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-violet-500/30 transition-colors">
            <Brain className="w-4 h-4 text-violet-400" />
            <span>AI / ML Models</span>
          </div>
          <span className="text-gray-700 hidden sm:inline">•</span>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-colors">
            <Code2 className="w-4 h-4 text-blue-400" />
            <span>Full-Stack Development</span>
          </div>
          <span className="text-gray-700 hidden sm:inline">•</span>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-colors">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Data Analytics & BI</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
