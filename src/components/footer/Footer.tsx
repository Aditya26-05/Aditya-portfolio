'use client';

import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#07070a] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-display font-bold text-white tracking-wider">
              {PORTFOLIO_DATA.personal.name}
            </h4>
            <p className="text-xs font-mono text-gray-500">
              B.Tech IT • AI/ML • Software Development
            </p>
          </div>
        </div>

        <div className="text-xs font-mono text-gray-500 text-center md:text-right">
          <p>© 2026 Aditya Raghuvanshi. All rights reserved.</p>
          <p className="text-[11px] text-gray-600 mt-0.5">
            Engineered with Next.js (App Router), TypeScript, Framer Motion & Tailwind CSS
          </p>
        </div>

        <button
          onClick={scrollToTop}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all duration-300 interactive"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
