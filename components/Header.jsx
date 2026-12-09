'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { nav } from '@/lib/site';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap bar">
        <Link href="/" className="logo" aria-label="1 to 4 Limited home">1<b>TO</b>4 <i>LIMITED</i></Link>
        <nav aria-label="Main">
          <ul id="menu" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
            {nav.map(([l, h]) => <li key={h}><Link href={h} aria-current={path === h ? 'page' : undefined}>{l}</Link></li>)}
            <li><Link href="/contact" className="btn btn-p" style={{ padding: '.5rem 1.2rem' }}>Contact</Link></li>
          </ul>
        </nav>
        <div className="ctrl">
          <ThemeToggle />
          <button className="ibtn burger" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        </div>
      </div>
    </header>
  );
}
