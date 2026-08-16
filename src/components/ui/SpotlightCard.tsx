'use client';

import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  spotlightColor?: string;
  cursorData?: string;
}

export default function SpotlightCard({
  children,
  className = '',
  onClick,
  spotlightColor = 'rgba(139, 92, 246, 0.22)',
  cursorData,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useSpring(0, { stiffness: 280, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 280, damping: 22 });
  const contentX = useSpring(0, { stiffness: 280, damping: 22 });
  const contentY = useSpring(0, { stiffness: 280, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    // 3D Tilt calculation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -5.5;
    const rotY = ((x - centerX) / centerX) * 5.5;

    rotateX.set(rotX);
    rotateY.set(rotY);
    contentX.set(rotY * 0.5);
    contentY.set(rotX * -0.5);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    contentX.set(0);
    contentY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor={cursorData}
      style={{
        transformStyle: 'preserve-3d',
        rotateX,
        rotateY,
      }}
      animate={{
        scale: isHovered ? 1.012 : 1,
      }}
      transition={{ type: 'spring' as const, stiffness: 320, damping: 20 }}
      className={`spotlight-card relative rounded-3xl p-6 sm:p-8 transition-colors duration-300 transform-gpu will-change-transform ${className}`}
    >
      {/* Radial Cursor Spotlight Glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 50%)`,
        }}
      />

      {/* Reactive Glowing Border */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl border border-transparent transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(192, 132, 252, 0.6), transparent 40%) border-box`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Specular Diagonal Sheen Reflection on Hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.04), transparent 40%)`,
        }}
      />

      {/* Parallax Content Container */}
      <motion.div
        style={{
          x: contentX,
          y: contentY,
        }}
        className="relative z-10 h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
