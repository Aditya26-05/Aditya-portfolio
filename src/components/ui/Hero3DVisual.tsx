'use client';

import React, { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export default function Hero3DVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 340);
    let height = (canvas.height = 340);

    // Create 3D Icosahedron / Geodesic Sphere vertices
    const vertices: Point3D[] = [];
    const phi = (1 + Math.sqrt(5)) / 2;
    const radius = 100;

    // Base 12 icosahedron vertices
    const basePoints: [number, number, number][] = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ];

    basePoints.forEach(([x, y, z]) => {
      const len = Math.sqrt(x * x + y * y + z * z);
      vertices.push({
        x: (x / len) * radius,
        y: (y / len) * radius,
        z: (z / len) * radius,
      });
    });

    // Subdivide edges to create geodesic wireframe connections
    const edges: [number, number][] = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const d = Math.hypot(
          vertices[i].x - vertices[j].x,
          vertices[i].y - vertices[j].y,
          vertices[i].z - vertices[j].z
        );
        if (d < radius * 1.15) {
          edges.push([i, j]);
        }
      }
    }

    // Inner Core Particle Cluster (AI Neural Node)
    const innerNodes: Point3D[] = [];
    for (let i = 0; i < 28; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phiAngle = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 55;
      const sinPhi = Math.sin(phiAngle);
      innerNodes.push({
        x: r * sinPhi * Math.cos(theta),
        y: r * sinPhi * Math.sin(theta),
        z: r * Math.cos(phiAngle),
      });
    }

    let rotX = 0;
    let rotY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      targetRotY = (x / rect.width) * 1.5;
      targetRotX = -(y / rect.height) * 1.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let angle = 0;

    const render = () => {
      angle += 0.008;
      // Smooth lerp rotation
      rotX += (targetRotX - rotX) * 0.05 + 0.003;
      rotY += (targetRotY - rotY) * 0.05 + 0.006;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const fov = 300;

      // Rotation matrix helpers
      const sinX = Math.sin(rotX);
      const cosX = Math.cos(rotX);
      const sinY = Math.sin(rotY);
      const cosY = Math.cos(rotY);

      const project = (p: Point3D) => {
        // Rotate Y
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;

        // Rotate X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const distance = fov + z2;
        const scale = fov / Math.max(distance, 10);
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          scale,
          z: z2,
        };
      };

      // 1. Draw Outer Wireframe Edges
      edges.forEach(([i, j]) => {
        const p1 = project(vertices[i]);
        const p2 = project(vertices[j]);

        const avgZ = (p1.z + p2.z) / 2;
        const alpha = Math.max(0.1, (avgZ + radius) / (radius * 2));

        ctx.strokeStyle = `rgba(139, 92, 246, ${alpha * 0.45})`;
        ctx.lineWidth = Math.max(0.6, p1.scale * 1.2);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // 2. Draw Polyhedron Glowing Vertices
      vertices.forEach((v) => {
        const p = project(v);
        const alpha = Math.max(0.2, (p.z + radius) / (radius * 2));

        const nodeRadius = Math.max(1.5, p.scale * 2.5);
        ctx.fillStyle = `rgba(6, 182, 212, ${alpha * 0.9})`;
        ctx.shadowColor = '#06b6d4';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, nodeRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // 3. Draw Inner AI Neural Core Nodes & Energy Pulses
      innerNodes.forEach((node) => {
        const p = project(node);
        const alpha = Math.max(0.2, (p.z + 55) / 110);

        ctx.fillStyle = `rgba(192, 132, 252, ${alpha * 0.85})`;
        ctx.shadowColor = '#c084fc';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.scale * 1.8), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Radial Center Glow
      const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 70);
      centerGlow.addColorStop(0, 'rgba(139, 92, 246, 0.25)');
      centerGlow.addColorStop(0.6, 'rgba(6, 182, 212, 0.08)');
      centerGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = centerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 70, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto flex items-center justify-center pointer-events-none select-none">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 via-cyan-500/15 to-transparent rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      {/* 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block relative z-10 filter drop-shadow-[0_0_25px_rgba(139,92,246,0.4)]"
      />
    </div>
  );
}
