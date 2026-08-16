'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CursorAnimation() {
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'project' | 'button'>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 350, mass: 0.35 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only enable on desktop pointer devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const projectCard = target.closest('[data-cursor="project"]');
      if (projectCard) {
        setCursorType('project');
        return;
      }

      const button = target.closest('button, [data-cursor="button"]');
      if (button) {
        setCursorType('button');
        return;
      }

      const link = target.closest('a, [data-cursor="pointer"]');
      if (link) {
        setCursorType('pointer');
        return;
      }

      setCursorType('default');
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  const isProject = cursorType === 'project';
  const isButton = cursorType === 'button';
  const isPointer = cursorType === 'pointer';
  const isExpanded = isProject || isButton || isPointer;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99] overflow-hidden custom-cursor-element">
      {/* Trailing Outer Spring Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border pointer-events-none flex items-center justify-center backdrop-blur-[1px]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isProject ? 68 : isButton ? 46 : isPointer ? 40 : isClicked ? 18 : 26,
          height: isProject ? 68 : isButton ? 46 : isPointer ? 40 : isClicked ? 18 : 26,
          backgroundColor: isProject
            ? 'rgba(139, 92, 246, 0.3)'
            : isButton
            ? 'rgba(139, 92, 246, 0.18)'
            : isPointer
            ? 'rgba(6, 182, 212, 0.15)'
            : 'transparent',
          borderColor: isProject
            ? 'rgba(192, 132, 252, 0.9)'
            : isExpanded
            ? 'rgba(139, 92, 246, 0.8)'
            : 'rgba(255, 255, 255, 0.4)',
          boxShadow: isProject
            ? '0 0 25px rgba(139, 92, 246, 0.6)'
            : isExpanded
            ? '0 0 15px rgba(139, 92, 246, 0.35)'
            : 'none',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 24 }}
      >
        {isProject && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-mono font-bold tracking-widest text-white uppercase text-glow-sm"
          >
            VIEW
          </motion.span>
        )}
      </motion.div>

      {/* Sharp Center Pointer Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none shadow-[0_0_10px_rgba(6,182,212,1)]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isProject ? 0 : isClicked ? 1.8 : 1,
          backgroundColor: isExpanded ? '#c084fc' : '#38bdf8',
        }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}
