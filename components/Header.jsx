'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { nav } from '@/lib/site';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Focus trap and Escape key
  useEffect(() => {
    if (!open) return;
    lastFocusedRef.current = document.activeElement;
    const menu = menuRef.current;
    const focusable = menu?.querySelectorAll('a, button');
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];
    first?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') { setOpen(false); lastFocusedRef.current?.focus(); return; }
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="wrap bar">
        <Link href="/" className="logo" aria-label="1 to 4 Limited home">1<b>TO</b>4 <i>LIMITED</i></Link>
        <nav aria-label="Main">
          <ul id="menu" ref={menuRef} className={open ? 'open' : ''} hidden={!open} onClick={() => setOpen(false)}>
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
