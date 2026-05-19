import React, { useMemo } from 'react';

export default function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: `${Math.random() * 4 + 2}px`,
        delay: `${Math.random() * 6}s`,
        duration: `${Math.random() * 6 + 4}s`,
        hue: Math.random() > 0.85 ? '255,43,214' : '0,255,229',
      })),
    []
  );

  return (
    <div className="particles-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animation: `floatUp ${p.duration} ${p.delay} infinite ease-in-out`,
            background: `rgba(${p.hue},0.55)`,
            boxShadow: `0 0 8px rgba(${p.hue},0.85)`,
          }}
        />
      ))}
    </div>
  );
}
