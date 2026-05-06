'use client';

import { useMemo } from 'react';

/**
 * Lightweight static particle field — pure SVG, no WebGL, no shaders.
 * Renders ~280 particles with deterministic layout (seeded). Subtle drift via CSS.
 * ~5x faster than the R3F version on slow machines.
 */
export function ParticleHero() {
  const particles = useMemo(() => {
    const arr = [];
    let seed = 1;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = 0; i < 280; i++) {
      arr.push({
        x: rand() * 100,
        y: rand() * 100,
        size: rand() * 1.5 + 0.5,
        opacity: rand() * 0.6 + 0.2,
        delay: rand() * 4,
      });
    }
    return arr;
  }, []);

  return (
    <div className="absolute inset-0">
      <svg
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 100 100"
      >
        <defs>
          <radialGradient id="particle-glow" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#9D85FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hero-vignette" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft violet glow behind particles */}
        <rect width="100" height="100" fill="url(#hero-vignette)" />

        {/* Particles */}
        {particles.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.size * 0.15}
            fill="url(#particle-glow)"
            opacity={p.opacity}
            style={{
              animation: `particleDrift 8s ease-in-out ${p.delay}s infinite alternate`,
              transformOrigin: `${p.x}% ${p.y}%`,
            }}
          />
        ))}
      </svg>

      <style jsx>{`
        @keyframes particleDrift {
          0% { transform: translateY(0px); opacity: 0.3; }
          100% { transform: translateY(-2px); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}