'use client';

import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';

export default function VentureCard({ v, i }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      setTilt({ x: rotateX, y: rotateY });
    };
    const handleLeave = () => setTilt({ x: 0, y: 0 });
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <article className="venture-card" ref={ref} data-reveal style={{ '--d': `${i * 0.1}s`, transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
      <div className="venture-preview">
        {v.thumb && (
          <Image src={v.thumb} alt={`${v.name} live preview`} width={600} height={400} className="venture-img" sizes="(max-width: 768px) 100vw, 50vw" />
        )}
        <div className="venture-holo"></div>
        <span className="venture-badge">Live</span>
      </div>
      <div className="venture-body">
        <h3>{v.tagline}</h3>
        <p>{v.description}</p>
        <div className="venture-tags">{v.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="venture-actions">
          <a className="btn btn-p" href={v.url} target="_blank" rel="noopener noreferrer">Visit site →</a>
        </div>
      </div>
    </article>
  );
}
