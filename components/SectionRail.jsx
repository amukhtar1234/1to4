'use client';
import { useEffect, useState } from 'react';

export default function SectionRail({ items }) {
  const [on, setOn] = useState(items[0][0]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="rail" aria-label="Page sections">
      {items.map(([id, l]) => <a key={id} href={`#${id}`} aria-current={on === id ? 'true' : undefined}><span>{l}</span><i /></a>)}
    </nav>
  );
}
