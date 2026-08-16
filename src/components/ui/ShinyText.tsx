'use client';

import React from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
  shimmerColor?: string;
  speed?: number;
}

export default function ShinyText({
  text,
  className = '',
  shimmerColor = 'rgba(255, 255, 255, 0.85)',
  speed = 3,
}: ShinyTextProps) {
  return (
    <span
      className={`inline-block relative overflow-hidden bg-clip-text text-transparent bg-gradient-to-r from-gray-400 via-white to-gray-400 ${className}`}
      style={{
        backgroundSize: '200% 100%',
        animation: `shimmer ${speed}s linear infinite`,
      }}
    >
      {text}
    </span>
  );
}
