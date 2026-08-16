import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface FloatingElementsProps {
  className?: string;
}

export function FloatingElements({ className = '' }: FloatingElementsProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  const elements = [
    { size: 120, x: '10%', y: '20%', duration: 25, delay: 0, opacity: 0.02, shape: 'rounded-full' },
    { size: 80, x: '80%', y: '30%', duration: 30, delay: 5, opacity: 0.015, shape: '' },
    { size: 150, x: '60%', y: '70%', duration: 35, delay: 10, opacity: 0.02, shape: 'rounded-full' },
    { size: 60, x: '25%', y: '80%', duration: 20, delay: 3, opacity: 0.025, shape: '' },
    { size: 100, x: '90%', y: '60%', duration: 28, delay: 8, opacity: 0.015, shape: 'rounded-full' },
  ];

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden z-[1] ${className}`} aria-hidden="true">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className={`absolute border border-white/[0.03] ${el.shape}`}
          style={{
            width: el.size,
            height: el.size,
            left: el.x,
            top: el.y,
            opacity: el.opacity,
          }}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, 15, -10, 5, 0],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
