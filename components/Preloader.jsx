'use client';
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if already visited this session
    const hasVisited = sessionStorage.getItem('pl');
    if (hasVisited) { 
      setOut(true); 
      return; 
    }
    
    const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) { 
      sessionStorage.setItem('pl', '1');
      setOut(true); 
      return; 
    }
    
    const t0 = performance.now(); let raf;
    const tick = (t) => { const k = Math.min((t - t0) / 1100, 1); setN(Math.round(k * 100)); if (k < 1) raf = requestAnimationFrame(tick); else { sessionStorage.setItem('pl', '1'); setOut(true); } };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);

  if (!mounted) return null;

  return (
    <div className={`pl ${out ? 'out' : ''}`} aria-hidden="true">
      <div><b>1<i>TO</i>4</b><span>{String(n).padStart(3, '0')}</span><div className="plbar" style={{ '--p': n / 100 }} /><small>LOADING SYSTEMS</small></div>
    </div>
  );
}
