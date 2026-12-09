'use client';
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);
  const [out, setOut] = useState(false);
  useEffect(() => {
    let seen = false; try { seen = !!sessionStorage.getItem('pl'); sessionStorage.setItem('pl', '1'); } catch {}
    if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { setGone(true); return; }
    const t0 = performance.now(); let raf;
    const tick = (t) => { const k = Math.min((t - t0) / 1100, 1); setN(Math.round(k * 100)); if (k < 1) raf = requestAnimationFrame(tick); else { setOut(true); setTimeout(() => setGone(true), 600); } };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);
  if (gone) return null;
  return (
    <div className={`pl ${out ? 'out' : ''}`} aria-hidden="true">
      <div><b>1<i>TO</i>4</b><span>{String(n).padStart(3, '0')}</span><div className="plbar" style={{ '--p': n / 100 }} /><small>LOADING SYSTEMS</small></div>
    </div>
  );
}
