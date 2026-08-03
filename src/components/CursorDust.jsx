import { useEffect, useState } from 'react';

const MAX_PARTICLES = 36;

const createParticle = (x, y) => ({
  id: `${x}-${y}-${Math.random().toString(36).slice(2)}`,
  x,
  y,
  size: Math.random() * 4 + 1.5,
  opacity: Math.random() * 0.35 + 0.2,
  driftX: (Math.random() - 0.5) * 24,
  driftY: (Math.random() - 0.5) * 24,
  rotation: Math.random() * 360,
});

const CursorDust = () => {
  const [particles, setParticles] = useState([]);
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const handleMove = (event) => {
      const { clientX, clientY } = event;
      setPointer({ x: clientX, y: clientY, active: true });
      setParticles((prev) => {
        const next = [...prev, createParticle(clientX, clientY)];
        return next.slice(-MAX_PARTICLES);
      });
    };

    const handleLeave = () => {
      setPointer((current) => ({ ...current, active: false }));
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="cursor-dust"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
            '--particle-drift-x': `${particle.driftX}px`,
            '--particle-drift-y': `${particle.driftY}px`,
            '--particle-rotation': `${particle.rotation}deg`,
          }}
        />
      ))}
      {pointer.active ? (
        <span
          className="cursor-glow"
          style={{ left: pointer.x, top: pointer.y }}
        />
      ) : null}
    </div>
  );
};

export default CursorDust;
