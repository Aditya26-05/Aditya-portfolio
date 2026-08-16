'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  blur?: boolean;
}

export default function TextReveal({
  text,
  className = '',
  delay = 0,
  as = 'h1',
  blur = true,
}: TextRevealProps) {
  const words = text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: (i: number = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: delay * i },
    }),
  };

  const wordVariants = {
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring' as const,
        damping: 14,
        stiffness: 90,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      filter: blur ? 'blur(8px)' : 'blur(0px)',
      transition: {
        type: 'spring' as const,
        damping: 14,
        stiffness: 90,
      },
    },
  };

  const Component = motion[as];

  return (
    <Component
      className={`inline-flex flex-wrap overflow-visible ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={wordVariants}
          className="mr-2 inline-block transform-gpu will-change-[transform,opacity,filter]"
        >
          {word}
        </motion.span>
      ))}
    </Component>
  );
}
