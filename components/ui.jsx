import Link from 'next/link';
import { actions, wa } from '@/lib/site';

export const PageHero = ({ eyebrow, title, children }) => (
  <section className="page"><div className="wrap">
    <p className="eyebrow" data-reveal>{eyebrow}</p><h1 className="h1" data-reveal style={{ '--d': '.1s' }}>{title}</h1>
    {children && <p className="lead" data-reveal style={{ '--d': '.2s' }}>{children}</p>}
  </div></section>
);
export const Status = ({ s }) => <span className={`badge s-${s.split(' ')[0]}`}>{s}</span>;
export const WorkCard = ({ w, i = 0 }) => (
  <article className="card" data-reveal style={{ '--d': `${(i % 3) * 0.1}s` }}>
    <Status s={w.status} /><p className="client">{w.client}</p><h3>{w.title}</h3><p>{w.text}</p>
    <div className="tags">{w.tags.map((t) => <span key={t}>{t}</span>)}</div>
  </article>
);
export const CtaBand = ({ title = 'Tell us the problem. We will show you what technology can do.' }) => (
  <section className="sec alt cta"><div className="wrap" data-reveal>
    <h2 className="h2">{title}</h2><p className="muted">Straight answers, no obligation.</p>
    <div className="row">
      {actions.map((a, i) => <a key={a.label} className={`btn ${i ? 'btn-o' : 'btn-p'}`} href={wa(a.msg)} target="_blank" rel="noopener noreferrer">{a.label}</a>)}
      <Link className="btn btn-o" href="/contact">Call or message</Link>
    </div>
  </div></section>
);
