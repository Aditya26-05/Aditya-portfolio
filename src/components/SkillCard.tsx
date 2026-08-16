import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SkillCardProps {
  name: string;
  description: string;
  index: number;
}

export function SkillCard({ name, description, index }: SkillCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      data-cursor
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group border border-white/[0.06] bg-white/[0.02] px-4 py-3
        hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300 cursor-default"
    >
      <span className="font-mono text-xs tracking-[0.1em] text-white/60 group-hover:text-white/90 transition-colors">
        {name}
      </span>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: 4, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="text-[11px] text-white/30 mt-2 leading-relaxed">
              {description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
