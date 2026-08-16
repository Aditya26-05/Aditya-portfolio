'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, FileText, Copy, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import MagneticButton from '../ui/MagneticButton';
import TextReveal from '../ui/TextReveal';
import SpotlightCard from '../ui/SpotlightCard';
import ScrollReveal from '../ui/ScrollReveal';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function ContactSection() {
  const { personal } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const emailAddress = "raghuvanshisai@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
    });
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-32 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-5xl mx-auto text-center space-y-12">
        {/* Section Pill */}
        <ScrollReveal direction="down">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono text-violet-300">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>07 // INITIATE CONTACT</span>
          </div>
        </ScrollReveal>

        {/* Large Cinematic Title */}
        <ScrollReveal>
          <div className="space-y-4">
            <TextReveal
              text="LET'S BUILD SOMETHING."
              className="text-4xl sm:text-7xl font-display font-extrabold text-white tracking-tight text-glow-lg"
            />
            <p className="max-w-xl mx-auto text-base sm:text-xl text-gray-400 font-sans">
              Have an idea, project, or opportunity? Let's connect.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Copy Email Bar */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="max-w-md mx-auto">
            <div className="p-2 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3 shadow-2xl backdrop-blur-xl hover:border-violet-500/30 transition-colors">
              <div className="flex items-center gap-3 pl-3 truncate">
                <Mail className="w-5 h-5 text-violet-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-mono text-gray-200 truncate">
                  {emailAddress}
                </span>
              </div>

              <button
                onClick={handleCopyEmail}
                className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs font-semibold flex items-center gap-2 transition-all shadow-lg shadow-violet-600/30 flex-shrink-0 interactive"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Real Links Button Grid */}
        <ScrollReveal direction="up" delay={0.3}>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <a
              href={personal.socials.email}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MagneticButton className="px-6 py-3.5 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-mono text-xs font-semibold gap-2 shadow-xl shadow-violet-600/20">
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </MagneticButton>
            </a>

            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MagneticButton className="px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-mono text-xs gap-2 hover:border-violet-500/40">
                <Github className="w-4 h-4 text-violet-400" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
              </MagneticButton>
            </a>

            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MagneticButton className="px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-mono text-xs gap-2 hover:border-blue-500/40">
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
              </MagneticButton>
            </a>

            <a
              href={personal.socials.resume}
              target="_blank"
              download
              rel="noopener noreferrer"
            >
              <MagneticButton className="px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-mono text-xs gap-2 hover:border-cyan-500/40">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
              </MagneticButton>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
