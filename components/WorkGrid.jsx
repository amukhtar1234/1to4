'use client';
import { useState } from 'react';
import { WorkCard } from './ui';

export default function WorkGrid({ items }) {
  const cats = ['All', ...new Set(items.map((w) => w.cat))];
  const [c, setC] = useState('All');
  const shown = items.filter((w) => c === 'All' || w.cat === c);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">{cats.map((k) => <button key={k} aria-pressed={c === k} onClick={() => setC(k)}>{k}</button>)}</div>
      <div className="grid">{shown.map((w, i) => <WorkCard key={w.title} w={w} i={i} />)}</div>
    </>
  );
}
