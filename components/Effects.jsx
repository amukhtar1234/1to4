'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Effects() {
  const path = usePathname();
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = (el) => {
      const to = +el.dataset.count; if (calm) { el.firstChild.nodeValue = to; return; }
      const t0 = performance.now();
      const tick = (t) => { const k = Math.min((t - t0) / 1400, 1); el.firstChild.nodeValue = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(count); if (e.target.dataset.count) count(e.target); io.unobserve(e.target);
    }), { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    const onScroll = () => document.documentElement.style.setProperty('--p', scrollY / Math.max(1, document.body.scrollHeight - innerHeight));
    let last = null;
    const reset = (c) => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); };
    const onMove = (e) => {
      const c = e.target.closest?.('.card');
      if (last && last !== c) { reset(last); last = null; }
      if (!c) return; const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
      if (calm || e.pointerType !== 'mouse') return;
      c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 9 + 'deg');
      c.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 9 + 'deg'); last = c;
    };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('pointermove', onMove, { passive: true }); onScroll();
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('pointermove', onMove); };
  }, [path]);
  return <div id="prog" aria-hidden="true" />;
}
