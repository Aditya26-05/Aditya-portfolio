'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  color: string;
}

export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = [
      'rgba(139, 92, 246, ',  // Violet
      'rgba(59, 130, 246, ',  // Blue
      'rgba(6, 182, 212, ',   // Cyan
      'rgba(192, 132, 252, ', // Purple Light
      'rgba(99, 102, 241, ',  // Indigo
    ];

    // Interactive Floating Nebula Dust
    const particleCount = Math.min(Math.floor((width * height) / 16000), 75);
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const alpha = Math.random() * 0.5 + 0.2;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 2 + 0.7,
        alpha,
        baseAlpha: alpha,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let mouseX = width / 2;
    let mouseY = height / 3;
    let targetMouseX = width / 2;
    let targetMouseY = height / 3;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let tick = 0;

    const render = () => {
      tick += 0.005;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // 1. Dynamic Aurora Wave Layers (Sine Wave Mesh)
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const yOffset = height * (0.2 + i * 0.25);
        ctx.moveTo(0, yOffset);

        for (let x = 0; x <= width; x += 20) {
          const wave =
            Math.sin(x * 0.003 + tick + i) * 60 +
            Math.cos(x * 0.002 - tick * 0.7) * 40;
          ctx.lineTo(x, yOffset + wave);
        }

        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, yOffset - 50, 0, yOffset + 300);
        if (i === 0) {
          grad.addColorStop(0, 'rgba(139, 92, 246, 0.09)');
          grad.addColorStop(1, 'rgba(7, 7, 10, 0)');
        } else if (i === 1) {
          grad.addColorStop(0, 'rgba(59, 130, 246, 0.07)');
          grad.addColorStop(1, 'rgba(7, 7, 10, 0)');
        } else {
          grad.addColorStop(0, 'rgba(6, 182, 212, 0.06)');
          grad.addColorStop(1, 'rgba(7, 7, 10, 0)');
        }
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // 2. Dynamic Luminous Plasma Orbs
      const orb1X = width * 0.3 + Math.sin(tick * 0.8) * 170 + (mouseX - width / 2) * 0.1;
      const orb1Y = height * 0.25 + Math.cos(tick * 0.6) * 120 + (mouseY - height / 2) * 0.1;
      const orb1R = width * 0.45;

      const orb2X = width * 0.7 + Math.cos(tick * 0.7) * 190 - (mouseX - width / 2) * 0.08;
      const orb2Y = height * 0.45 + Math.sin(tick * 0.9) * 130 - (mouseY - height / 2) * 0.08;
      const orb2R = width * 0.4;

      const orb3X = width * 0.5 + Math.sin(tick * 0.5) * 220;
      const orb3Y = height * 0.8 + Math.cos(tick * 1.1) * 110;
      const orb3R = width * 0.38;

      // Violet Aurora Orb
      const g1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, orb1R);
      g1.addColorStop(0, 'rgba(139, 92, 246, 0.25)');
      g1.addColorStop(0.4, 'rgba(139, 92, 246, 0.08)');
      g1.addColorStop(1, 'rgba(7, 7, 10, 0)');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(orb1X, orb1Y, orb1R, 0, Math.PI * 2);
      ctx.fill();

      // Blue Aurora Orb
      const g2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, orb2R);
      g2.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
      g2.addColorStop(0.45, 'rgba(59, 130, 246, 0.06)');
      g2.addColorStop(1, 'rgba(7, 7, 10, 0)');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(orb2X, orb2Y, orb2R, 0, Math.PI * 2);
      ctx.fill();

      // Cyan Aurora Orb
      const g3 = ctx.createRadialGradient(orb3X, orb3Y, 0, orb3X, orb3Y, orb3R);
      g3.addColorStop(0, 'rgba(6, 182, 212, 0.16)');
      g3.addColorStop(0.5, 'rgba(6, 182, 212, 0.04)');
      g3.addColorStop(1, 'rgba(7, 7, 10, 0)');
      ctx.fillStyle = g3;
      ctx.beginPath();
      ctx.arc(orb3X, orb3Y, orb3R, 0, Math.PI * 2);
      ctx.fill();

      // 3. Interactive Floating Nebula Particles with Real-time Mouse Repulsion
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Twinkle effect
        p.alpha = p.baseAlpha + Math.sin(tick * 4 + i) * 0.12;

        // Mouse gravity & soft repulsion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          p.x += (dx / dist) * force * 2.5;
          p.y += (dy / dist) * force * 2.5;
        }

        ctx.fillStyle = `${p.color}${Math.max(0.1, p.alpha)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect adjacent stars with glowing lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist2 = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist2 < 120) {
            ctx.strokeStyle = `rgba(167, 139, 250, ${(1 - dist2 / 120) * 0.18})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dynamic Aurora Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block opacity-100" />

      {/* Subtle Geometric Matrix Grid */}
      <div
        className="absolute inset-0 opacity-[0.045] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Fine Noise Grain Overlay */}
      <div className="absolute inset-0 bg-noise pointer-events-none" />

      {/* Atmospheric Top & Bottom Depth Mask */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07070a]/25 via-transparent to-[#07070a]/90 pointer-events-none" />
    </div>
  );
}
