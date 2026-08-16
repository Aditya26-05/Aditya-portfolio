import { useState } from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
}

export function GlitchText({ text, className = '' }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  return (
    <span
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsGlitching(true)}
      onMouseLeave={() => setIsGlitching(false)}
      data-cursor
    >
      {/* Main text */}
      <span className="relative z-10">{text}</span>

      {/* Glitch layers */}
      {isGlitching && (
        <>
          <motion.span
            className="absolute inset-0 text-white/80 z-20"
            animate={{
              x: [0, -2, 3, -1, 0, 2, -3, 0],
              opacity: [1, 0.8, 1, 0.6, 1, 0.9, 0.7, 1],
            }}
            transition={{ duration: 0.4, ease: 'linear' }}
            style={{ clipPath: 'inset(20% 0 40% 0)' }}
            aria-hidden="true"
          >
            {text}
          </motion.span>
          <motion.span
            className="absolute inset-0 text-white/60 z-20"
            animate={{
              x: [0, 3, -2, 1, 0, -2, 3, 0],
              opacity: [1, 0.6, 0.9, 0.8, 1, 0.7, 0.8, 1],
            }}
            transition={{ duration: 0.3, ease: 'linear' }}
            style={{ clipPath: 'inset(60% 0 10% 0)' }}
            aria-hidden="true"
          >
            {text}
          </motion.span>
        </>
      )}
    </span>
  );
}
