'use client';
import { useEffect, useState } from 'react';

export default function Rotator({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);
  return (<><span className="sr">every sector of business</span><span key={i} className="rot txt-grad" aria-hidden="true">{words[i]}.</span></>);
}
