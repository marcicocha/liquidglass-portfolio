'use client';
import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Grid dot pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        }}
      />

      {/* Pink orb */}
      <div
        className="animate-float absolute rounded-full"
        style={{
          width: '600px',
          height: '600px',
          top: '-100px',
          right: '-100px',
          background: 'radial-gradient(circle, rgba(255,45,120,0.12) 0%, rgba(255,45,120,0.04) 50%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Grey orb */}
      <div
        className="animate-float-reverse absolute rounded-full"
        style={{
          width: '500px',
          height: '500px',
          bottom: '10%',
          left: '-80px',
          background: 'radial-gradient(circle, rgba(100,100,120,0.1) 0%, rgba(80,80,100,0.04) 50%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Subtle pink mid orb */}
      <div
        className="animate-float absolute rounded-full"
        style={{
          width: '300px',
          height: '300px',
          top: '45%',
          left: '45%',
          background: 'radial-gradient(circle, rgba(255,45,120,0.06) 0%, transparent 70%)',
          filter: 'blur(30px)',
          animationDelay: '-5s',
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />
    </div>
  );
}