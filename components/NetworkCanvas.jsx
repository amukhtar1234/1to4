'use client';
import { useEffect, useRef } from 'react';

export default function NetworkCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, pts, raf, on = true, mx = -999, my = -999, tick = 0, col = '#22B8F0';
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const init = () => {
      w = c.offsetWidth; h = c.offsetHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(18, Math.min(58, Math.round((w * h) / 24000)));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
    };
    const draw = () => {
      if (tick++ % 90 === 0) col = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || col;
      x.clearRect(0, 0, w, h); x.fillStyle = x.strokeStyle = col;
      for (const p of pts) {
        if (!calm) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; }
        x.globalAlpha = 0.7; x.beginPath(); x.arc(p.x, p.y, 1.6, 0, 6.3); x.fill();
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 130) { x.globalAlpha = (1 - d / 130) * 0.35; x.beginPath(); x.moveTo(pts[i].x, pts[i].y); x.lineTo(pts[j].x, pts[j].y); x.stroke(); }
        }
        const dm = Math.hypot(pts[i].x - mx, pts[i].y - my);
        if (dm < 170) { x.globalAlpha = (1 - dm / 170) * 0.6; x.beginPath(); x.moveTo(pts[i].x, pts[i].y); x.lineTo(mx, my); x.stroke(); }
      }
      if (!calm && on) raf = requestAnimationFrame(draw);
    };
    const move = (e) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const handleVisibility = () => {
      if (document.hidden) {
        on = false;
        cancelAnimationFrame(raf);
      } else if (!calm) {
        on = true;
        raf = requestAnimationFrame(draw);
      }
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !calm) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } });
    init(); draw(); io.observe(c); addEventListener('pointermove', move, { passive: true }); addEventListener('resize', init); document.addEventListener('visibilitychange', handleVisibility);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('pointermove', move); removeEventListener('resize', init); document.removeEventListener('visibilitychange', handleVisibility); };
  }, []);
  return <canvas ref={ref} className="net" aria-hidden="true" />;
}
