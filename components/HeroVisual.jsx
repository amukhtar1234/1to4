'use client';
import { useEffect, useRef, useState } from 'react';

const orbitalCards = [
  { angle: 0, icon: '⚙', title: 'Business Systems', subtitle: 'POS, inventory & operations' },
  { angle: 45, icon: '◧', title: 'Websites & Platforms', subtitle: 'Catalogues, storefronts, web apps' },
  { angle: 90, icon: '</>', title: 'Custom Software', subtitle: 'Tailored automation & AI tools' },
  { angle: 135, icon: '◈', title: 'IT Consulting', subtitle: 'Strategy, process, implementation' },
  { angle: 180, icon: '🖥', title: 'ICT Infrastructure', subtitle: 'Networks, labs, hardware supply' },
  { angle: 225, icon: '📦', title: 'Hardware Supply', subtitle: 'Devices, bulk procurement' },
  { angle: 270, icon: '🌾', title: 'Agricultural Advisory', subtitle: 'Farm planning, Halal research' },
  { angle: 315, icon: '🏢', title: 'Enterprise Operations', subtitle: 'Retail, health, beverages' },
];

export default function HeroVisual() {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  useEffect(() => {
    const resize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const { width, height } = dimensions;
  const centerX = width / 2;
  const centerY = height / 2;
  const maxRadius = Math.min(width, height) * 0.38;
  const ringCount = 4;

  const ringRadii = Array.from({ length: ringCount }, (_, i) => 
    maxRadius * (0.35 + i * 0.18)
  );

  const cardPositions = orbitalCards.map((card, i) => {
    const angleRad = (card.angle - 90) * Math.PI / 180;
    const radius = maxRadius * 0.85;
    const x = centerX + Math.cos(angleRad) * radius;
    const y = centerY + Math.sin(angleRad) * radius;
    return { ...card, x, y, index: i };
  });

  if (width === 0 || height === 0) {
    return (
      <div ref={containerRef} className="hero-visual" aria-hidden="true" style={{ aspectRatio: '1 / 1', maxWidth: '520px', margin: '0 auto' }} />
    );
  }

  return (
    <div ref={containerRef} className="hero-visual" aria-hidden="true" style={{ width, height, position: 'relative' }}>
      {/* Background glow layers */}
      <div className="hero-visual__glow hero-visual__glow--left" style={{ 
        width: width * 0.8, 
        height: width * 0.8,
        left: -width * 0.15,
        top: height * 0.1,
      }} />
      <div className="hero-visual__glow hero-visual__glow--right" style={{ 
        width: width * 0.6, 
        height: width * 0.6,
        right: -width * 0.1,
        top: height * 0.05,
      }} />
      <div className="hero-visual__glow hero-visual__glow--center" style={{ 
        width: maxRadius * 1.6, 
        height: maxRadius * 1.6,
        left: centerX - maxRadius * 0.8,
        top: centerY - maxRadius * 0.8,
      }} />

      {/* Concentric rings */}
      <div className="hero-visual__rings" style={{ 
        width: maxRadius * 2, 
        height: maxRadius * 2,
        left: centerX - maxRadius,
        top: centerY - maxRadius,
      }}>
        {ringRadii.map((r, i) => (
          <div 
            key={i} 
            className="hero-visual__ring" 
            style={{ 
              width: r * 2, 
              height: r * 2,
              left: maxRadius - r,
              top: maxRadius - r,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${12 + i * 3}s`,
            }} 
          />
        ))}
      </div>

      {/* Central hub */}
      <div className="hero-visual__hub" style={{ 
        left: centerX, 
        top: centerY,
      }}>
        <div className="hero-visual__core" />
        <div className="hero-visual__core-ring" />
        <div className="hero-visual__core-ring hero-visual__core-ring--outer" />
        <div className="hero-visual__orbitals">
          {[0, 1, 2].map((i) => (
            <div key={i} className="hero-visual__orbital" style={{ 
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }} />
          ))}
        </div>
        <div className="hero-visual__hub-label">
          <span className="hero-visual__hub-title">1 TO 4</span>
          <span className="hero-visual__hub-subtitle">Technology • Innovation • Enterprise</span>
        </div>
      </div>

      {/* Orbital feature cards */}
      <div className="hero-visual__cards" style={{ 
        width: width, 
        height: height,
        left: 0,
        top: 0,
      }}>
        {cardPositions.map((card) => (
          <div 
            key={card.index} 
            className="hero-visual__card"
            style={{ 
              left: card.x, 
              top: card.y,
              animationDelay: `${card.index * 0.08}s`,
            }}
            data-reveal
          >
            <span className="hero-visual__card-icon" aria-hidden="true">{card.icon}</span>
            <div className="hero-visual__card-content">
              <strong className="hero-visual__card-title">{card.title}</strong>
              <span className="hero-visual__card-subtitle">{card.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .hero-visual {
          position: relative;
          overflow: visible;
        }
        .hero-visual__glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.35;
          pointer-events: none;
          animation: glowPulse 8s ease-in-out infinite;
        }
        .hero-visual__glow--left {
          background: radial-gradient(circle at 30% 40%, rgba(34, 184, 240, 0.45), rgba(34, 184, 240, 0.15) 50%, transparent 70%);
        }
        .hero-visual__glow--right {
          background: radial-gradient(circle at 70% 60%, rgba(120, 80, 200, 0.35), rgba(120, 80, 200, 0.1) 50%, transparent 70%);
        }
        .hero-visual__glow--center {
          background: radial-gradient(circle at 50% 50%, rgba(34, 184, 240, 0.25), transparent 65%);
          animation: glowPulseCenter 6s ease-in-out infinite;
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(1.08); }
        }
        @keyframes glowPulseCenter {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(1.1); }
        }

        .hero-visual__rings {
          position: absolute;
          pointer-events: none;
        }
        .hero-visual__ring {
          position: absolute;
          border: 1px solid rgba(34, 184, 240, 0.12);
          border-radius: 50%;
          animation: ringRotate linear infinite;
          transform-origin: center;
        }
        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .hero-visual__hub {
          position: absolute;
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          pointer-events: none;
          z-index: 10;
        }
        .hero-visual__core {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), #0ea5e9);
          box-shadow: 
            0 0 0 3px rgba(34, 184, 240, 0.25),
            0 0 30px 10px rgba(34, 184, 240, 0.4),
            0 0 60px 20px rgba(34, 184, 240, 0.2),
            inset 0 2px 4px rgba(255, 255, 255, 0.2);
          animation: corePulse 3s ease-in-out infinite;
          position: relative;
          z-index: 2;
        }
        @keyframes corePulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(34, 184, 240, 0.25), 0 0 30px 10px rgba(34, 184, 240, 0.4), 0 0 60px 20px rgba(34, 184, 240, 0.2), inset 0 2px 4px rgba(255, 255, 255, 0.2); }
          50% { box-shadow: 0 0 0 6px rgba(34, 184, 240, 0.35), 0 0 40px 15px rgba(34, 184, 240, 0.5), 0 0 80px 30px rgba(34, 184, 240, 0.3), inset 0 2px 4px rgba(255, 255, 255, 0.2); }
        }
        .hero-visual__core-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 84px;
          height: 84px;
          border: 1px solid rgba(34, 184, 240, 0.25);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          animation: ringRotate 20s linear infinite;
        }
        .hero-visual__core-ring--outer {
          width: 112px;
          height: 112px;
          border-color: rgba(34, 184, 240, 0.15);
          animation-direction: reverse;
          animation-duration: 30s;
        }
        .hero-visual__orbitals {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 140px;
          height: 140px;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .hero-visual__orbital {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 6px;
          height: 6px;
          background: var(--accent);
          border-radius: 50%;
          box-shadow: 0 0 8px 2px var(--accent);
          transform: translate(-50%, -50%) rotate(0deg) translateX(70px) rotate(0deg);
          animation: orbitalSpin linear infinite;
        }
        @keyframes orbitalSpin {
          from { transform: translate(-50%, -50%) rotate(0deg) translateX(70px) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg) translateX(70px) rotate(-360deg); }
        }
        .hero-visual__hub-label {
          margin-top: 1.25rem;
          text-align: center;
          pointer-events: auto;
        }
        .hero-visual__hub-title {
          display: block;
          font: 800 1.1rem var(--d);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text);
          margin-bottom: 0.25rem;
        }
        .hero-visual__hub-subtitle {
          display: block;
          font: 500 0.75rem var(--b);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent);
        }

        .hero-visual__cards {
          position: absolute;
          pointer-events: none;
        }
        .hero-visual__card {
          position: absolute;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 1rem;
          background: rgba(15, 24, 41, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 14px;
          box-shadow: 0 12px 32px -8px rgba(0, 0, 0, 0.4);
          pointer-events: auto;
          opacity: 0;
          transform: translate(-50%, -50%) translateY(20px);
          animation: cardIn 0.6s ease forwards;
          transition: transform 0.2s ease, border-color 0.3s, box-shadow 0.3s;
          min-width: 180px;
          max-width: 200px;
        }
        .hero-visual__card:hover {
          transform: translate(-50%, -50%) translateY(-4px);
          border-color: rgba(34, 184, 240, 0.4);
          box-shadow: 0 20px 40px -12px rgba(34, 184, 240, 0.25);
        }
        @keyframes cardIn {
          to { opacity: 1; transform: translate(-50%, -50%) translateY(0); }
        }
        .hero-visual__card-icon {
          font-size: 1.25rem;
          line-height: 1;
          flex-shrink: 0;
        }
        .hero-visual__card-content {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }
        .hero-visual__card-title {
          font: 600 0.85rem var(--b);
          color: var(--text);
          line-height: 1.2;
        }
        .hero-visual__card-subtitle {
          font: 400 0.7rem var(--b);
          color: var(--muted);
          line-height: 1.2;
        }

        @media (max-width: 900px) {
          .hero-visual__card {
            min-width: 150px;
            max-width: 170px;
            padding: 0.7rem 0.85rem;
            gap: 0.6rem;
          }
          .hero-visual__card-title { font-size: 0.78rem; }
          .hero-visual__card-subtitle { font-size: 0.65rem; }
          .hero-visual__core { width: 48px; height: 48px; }
          .hero-visual__core-ring { width: 72px; height: 72px; }
          .hero-visual__core-ring--outer { width: 96px; height: 96px; }
          .hero-visual__orbitals { width: 120px; height: 120px; }
          .hero-visual__orbital { transform: translate(-50%, -50%) rotate(0deg) translateX(60px) rotate(0deg); }
          @keyframes orbitalSpin {
            from { transform: translate(-50%, -50%) rotate(0deg) translateX(60px) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg) translateX(60px) rotate(-360deg); }
          }
        }
        @media (max-width: 560px) {
          .hero-visual__card {
            min-width: 130px;
            max-width: 150px;
            padding: 0.6rem 0.75rem;
            gap: 0.5rem;
          }
          .hero-visual__card-title { font-size: 0.72rem; }
          .hero-visual__card-subtitle { font-size: 0.6rem; }
          .hero-visual__card-icon { font-size: 1.1rem; }
          .hero-visual__hub-title { font-size: 0.9rem; }
          .hero-visual__hub-subtitle { font-size: 0.65rem; }
          .hero-visual__core { width: 40px; height: 40px; }
          .hero-visual__core-ring { width: 60px; height: 60px; }
          .hero-visual__core-ring--outer { width: 80px; height: 80px; }
          .hero-visual__orbitals { width: 100px; height: 100px; }
          .hero-visual__orbital { transform: translate(-50%, -50%) rotate(0deg) translateX(50px) rotate(0deg); }
          @keyframes orbitalSpin {
            from { transform: translate(-50%, -50%) rotate(0deg) translateX(50px) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg) translateX(50px) rotate(-360deg); }
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-visual__glow,
          .hero-visual__ring,
          .hero-visual__core,
          .hero-visual__core-ring,
          .hero-visual__orbital {
            animation: none !important;
          }
          .hero-visual__card {
            animation: none !important;
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }
      `}</style>
    </div>
  );
}