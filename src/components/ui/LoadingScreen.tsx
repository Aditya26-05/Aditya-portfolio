'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Sparkles, CheckCircle2 } from 'lucide-react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Smooth incremental step ensuring every number and full 100% is displayed
      const increment = current < 70 ? Math.floor(Math.random() * 5) + 3 : Math.floor(Math.random() * 3) + 2;
      current = Math.min(current + increment, 100);
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        setIsCompleted(true);
        // Hold at 100% complete so user sees full bar and 100%
        setTimeout(() => {
          setIsLoading(false);
        }, 600);
      }
    }, 35);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07070a] px-4 select-none"
        >
          {/* Ambient Glowing Aurora Background */}
          <div className="absolute w-[500px] h-[500px] bg-violet-600/25 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
          <div className="absolute w-[350px] h-[350px] bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none translate-x-28 translate-y-16" />

          {/* Center Card Container */}
          <div className="relative z-10 max-w-md w-full flex flex-col items-center text-center space-y-8 p-6">
            {/* Terminal Logo Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 via-blue-600 to-cyan-400 p-0.5 shadow-[0_0_35px_rgba(139,92,246,0.6)]"
            >
              <div className="w-full h-full bg-[#07070a] rounded-2xl flex items-center justify-center text-violet-400">
                <Terminal className="w-7 h-7" />
              </div>
            </motion.div>

            {/* Name Presentation */}
            <div className="space-y-2">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-4xl font-display font-extrabold tracking-widest text-white uppercase text-glow-lg"
              >
                ADITYA RAGHUVANSHI
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xs font-mono text-gray-400 tracking-widest uppercase flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                <span>AI/ML & Software Developer</span>
              </motion.p>
            </div>

            {/* Progress Bar & Status */}
            <div className="w-full space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400 tracking-wider flex items-center gap-1.5">
                  {isCompleted ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> SYSTEM READY
                    </span>
                  ) : (
                    <span>// INITIALIZING SYSTEM</span>
                  )}
                </span>
                <span className="text-cyan-400 font-bold text-sm tracking-wider font-mono">
                  {progress}%
                </span>
              </div>

              {/* High-Contrast Neon Filled Line */}
              <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/15 shadow-inner">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-300 rounded-full transition-all duration-75 shadow-[0_0_15px_rgba(6,182,212,0.9)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
