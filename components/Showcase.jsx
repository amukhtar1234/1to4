'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { showcase } from '@/lib/site';

export default function Showcase() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((x) => (x + 1) % showcase.length), 3600);
    return () => clearTimeout(t);
  }, [i, hold]);
  const s = showcase[i];
  return (
    <div className="show" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="sh-top"><span>SOLUTION {String(i + 1).padStart(2, '0')} / {String(showcase.length).padStart(2, '0')}</span><span className="sh-live">● EXPLORING</span></div>
      <div className="sh-body" key={i}>
        <p className="eyebrow">{s.label}</p><h3>{s.title}</h3>
        <div className="sh-tags">{s.tags.map((t, k) => <span key={t} style={{ '--i': k }}>{t}</span>)}</div>
      </div>
      <div className="sh-bar"><i key={`${i}-${hold}`} className={hold ? 'hold' : ''} /></div>
      <div className="sh-foot">
        <div className="sh-dots">{showcase.map((x, k) => <button key={x.label} aria-label={x.label} aria-current={k === i} onClick={() => setI(k)} />)}</div>
        <Link href="/solutions" className="hl">See solutions →</Link>
      </div>
    </div>
  );
}
