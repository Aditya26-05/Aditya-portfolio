'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'project' | 'button'>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [angle, setAngle] = useState(0);
  const [velocity, setVelocity] = useState(0);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 350, mass: 0.35 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Disable on mobile / touch screen
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      const vel = Math.min(Math.sqrt(dx * dx + dy * dy), 30);
      const ang = Math.atan2(dy, dx) * (180 / Math.PI);

      setVelocity(vel);
      setAngle(ang);

      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      lastPos.current = { x: e.clientX, y: e.clientY };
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

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  const isProject = cursorType === 'project';
  const isButton = cursorType === 'button';
  const isPointer = cursorType === 'pointer';
  const isExpanded = isProject || isButton || isPointer;

  return (
    <div className="custom-cursor-element pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Soft Trailing Ambient Ring with Velocity Physics */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border pointer-events-none flex items-center justify-center backdrop-blur-[1px]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          rotate: `${angle}deg`,
        }}
        animate={{
          width: isProject ? 72 : isButton ? 48 : isPointer ? 40 : 24 + velocity * 0.4,
          height: isProject ? 72 : isButton ? 48 : isPointer ? 40 : Math.max(16, 24 - velocity * 0.2),
          backgroundColor: isProject
            ? 'rgba(139, 92, 246, 0.3)'
            : isButton
            ? 'rgba(139, 92, 246, 0.16)'
            : isPointer
            ? 'rgba(59, 130, 246, 0.14)'
            : 'transparent',
          borderColor: isProject
            ? 'rgba(192, 132, 252, 0.9)'
            : isExpanded
            ? 'rgba(139, 92, 246, 0.7)'
            : 'rgba(255, 255, 255, 0.3)',
          boxShadow: isProject
            ? '0 0 25px rgba(139, 92, 246, 0.5)'
            : isButton
            ? '0 0 16px rgba(139, 92, 246, 0.3)'
            : 'none',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 26 }}
      >
        {isProject && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ rotate: `${-angle}deg` }}
            className="text-[10px] font-mono font-bold tracking-widest text-white uppercase text-glow-sm"
          >
            VIEW
          </motion.span>
        )}
      </motion.div>

      {/* Center Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none shadow-[0_0_12px_rgba(139,92,246,1)]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isProject ? 0 : isButton ? 1.5 : 1,
          backgroundColor: isExpanded ? '#c084fc' : '#ffffff',
        }}
        transition={{ duration: 0.12 }}
      />
    </div>
  );
}
