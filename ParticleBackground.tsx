"use client";

import { useMemo } from "react";

type Particle = { left: string; delay: string; duration: string; size: number; symbol: string };

export default function ParticleBackground() {
  const particles = useMemo<Particle[]>(() =>
    Array.from({ length: 24 }, (_, index) => ({
      left: `${(index * 37 + 11) % 100}%`,
      delay: `${(index % 8) * -1.7}s`,
      duration: `${14 + (index % 9) * 2}s`,
      size: 8 + (index % 4) * 3,
      symbol: index % 3 === 0 ? "✦" : "♡"
    })), []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles.map((particle, index) => (
        <span
          key={index}
          className="absolute bottom-[-30px] animate-float text-rose/20"
          style={{
            left: particle.left,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            fontSize: particle.size
          }}
        >
          {particle.symbol}
        </span>
      ))}
      <style jsx>{`
        @keyframes float {
          0% { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
          12% { opacity: .65; }
          85% { opacity: .35; }
          100% { transform: translate3d(24px, -110vh, 0) rotate(35deg); opacity: 0; }
        }
        .animate-float { animation-name: float; animation-timing-function: linear; animation-iteration-count: infinite; }
        @media (prefers-reduced-motion: reduce) { .animate-float { animation: none; display: none; } }
      `}</style>
    </div>
  );
}
