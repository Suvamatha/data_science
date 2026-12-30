import React from 'react';
import type { WorldAccent } from '../types/portfolio';

interface AtmosphericBackgroundProps {
  accent?: WorldAccent | 'default';
}

const PARTICLES = [
  { top: '12%', left: '8%', size: 3, delay: '0s', duration: '6s' },
  { top: '24%', left: '84%', size: 4, delay: '1.2s', duration: '7s' },
  { top: '68%', left: '15%', size: 3, delay: '2.1s', duration: '5.5s' },
  { top: '76%', left: '78%', size: 2, delay: '0.6s', duration: '6.5s' },
  { top: '42%', left: '92%', size: 3, delay: '1.8s', duration: '7.5s' },
  { top: '86%', left: '42%', size: 3, delay: '0.9s', duration: '6s' },
  { top: '18%', left: '48%', size: 2, delay: '2.5s', duration: '8s' },
  { top: '54%', left: '6%', size: 4, delay: '1.5s', duration: '6.8s' },
];

export const AtmosphericBackground: React.FC<AtmosphericBackgroundProps> = ({
  accent = 'default',
}) => {
  const primaryGlow =
    accent === 'purple'
      ? 'bg-purple-600/20'
      : accent === 'cyan'
        ? 'bg-cyan-500/20'
        : 'bg-blue-600/20';

  const secondaryGlow =
    accent === 'purple'
      ? 'bg-cyan-500/15'
      : accent === 'cyan'
        ? 'bg-indigo-500/20'
        : 'bg-purple-600/20';

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050816]">
      {/* Perspective / flat cyber grid */}
      <div className="game-grid-bg absolute inset-0 opacity-70" />

      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 0%, rgba(5, 8, 22, 0.65) 65%, rgba(5, 8, 22, 0.96) 100%)',
        }}
      />

      {/* Ambient neon orbs */}
      <div
        className={`absolute -top-32 -left-24 h-96 w-96 rounded-full blur-[120px] transition-colors duration-700 ${primaryGlow}`}
      />
      <div
        className={`absolute -right-24 -bottom-32 h-[28rem] w-[28rem] rounded-full blur-[130px] transition-colors duration-700 ${secondaryGlow}`}
      />

      {/* Floating particles */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="animate-float-slow absolute rounded-full bg-cyan-300/50 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}

      {/* Subtle scanline texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 4px)',
        }}
      />
    </div>
  );
};
