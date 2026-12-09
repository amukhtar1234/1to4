'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { shortNames, wa } from '@/lib/site';

export default function ServiceTabs({ items }) {
  const [i, setI] = useState(0);
  const refs = useRef([]);
  const s = items[i];
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (i + (e.key === 'ArrowRight' ? 1 : items.length - 1)) % items.length;
    setI(n); refs.current[n]?.focus();
  };
  return (
    <div className="tabs">
      <div className="tablist" role="tablist" aria-label="Services" onKeyDown={onKey}>
        {items.map((x, j) => (
          <button key={x.id} ref={(el) => (refs.current[j] = el)} role="tab" id={`tab-${x.id}`} aria-selected={i === j} aria-controls="svc-panel" tabIndex={i === j ? 0 : -1} onClick={() => setI(j)}>
            <span>{x.n}</span>{shortNames[x.id]}
          </button>
        ))}
      </div>
      <div className="tabpanel" role="tabpanel" id="svc-panel" aria-labelledby={`tab-${s.id}`} key={s.id}>
        <div>
          <div className="ic">{s.icon}</div><h3>{s.title}</h3><p className="muted">{s.text}</p>
          <div className="row"><a className="btn btn-p" target="_blank" rel="noopener noreferrer" href={wa(`Hello 1 to 4 Limited, I'm interested in: ${s.title}.`)}>Discuss this</a>
            <Link className="btn btn-o" href={`/services#${s.id}`}>Full details</Link></div>
        </div>
        <ul className="list">{s.items.map((t, k) => <li key={t} style={{ '--i': k }}>{t}</li>)}</ul>
      </div>
    </div>
  );
}
