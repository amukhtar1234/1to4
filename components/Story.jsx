'use client';
import { useEffect, useRef, useState } from 'react';
import { chapters } from '@/lib/site';

export default function Story() {
  const ref = useRef(null);
  const [a, setA] = useState(0);
  useEffect(() => {
    const on = () => {
      const r = ref.current.getBoundingClientRect();
      const p = Math.min(0.999, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      setA(Math.floor(p * chapters.length));
    };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return (
    <section id="story" className="story" ref={ref} style={{ '--n': chapters.length }}>
      <div className="story-in"><div className="wrap">
        <div className="story-step">STEP {String(a + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}<i style={{ '--p': (a + 1) / chapters.length }} /></div>
        {chapters.map(([k, t], i) => (
          <div key={k} className={`chap ${i === a ? 'on' : ''}`} aria-hidden={i !== a}>
            <p className="eyebrow">{k}</p><p className="big">{t}</p>
          </div>
        ))}
      </div></div>
    </section>
  );
}
