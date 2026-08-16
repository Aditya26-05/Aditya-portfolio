import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AnimatedBorderProps {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}

export function AnimatedBorder({ children, className = '', active = true }: AnimatedBorderProps) {
  const prefersReduced = useReducedMotion();

  if (!active || prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`relative ${className}`}>
      {/* Animated gradient background */}
      <motion.div
        className="absolute -inset-[1px] opacity-30"
        style={{
          background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.1), transparent, rgba(255,255,255,0.05), transparent)',
          borderRadius: 'inherit',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
      {/* Content */}
      <div className="relative bg-black">
        {children}
      </div>
    </div>
  );
}
