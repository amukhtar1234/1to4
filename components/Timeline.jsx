'use client';
import { useEffect, useRef, useState } from 'react';

export default function Timeline({ items }) {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const r = ref.current.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height)));
    };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return (
    <ol className="tl" ref={ref} style={{ '--p': p }}>
      {items.map(([k, t, d], i) => (
        <li key={k + t} className={p * items.length > i + 0.1 ? 'on' : ''}>
          <span className="tk">{k}</span><strong>{t}</strong><p className="muted">{d}</p>
        </li>
      ))}
    </ol>
  );
}
