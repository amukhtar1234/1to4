import { PageHero, CtaBand } from '@/components/ui';
import { industries } from '@/lib/site';
export const metadata = { title: 'Industries', description: 'Technology for retail, textiles, agriculture, education, real estate, health, energy and public-sector organisations in Nigeria.', alternates: { canonical: '/industries' } };

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries" title="One technology partner, many sectors.">We work where we understand the operations and the people behind them.</PageHero>
      <section className="sec"><div className="wrap"><div className="grid">
        {industries.map(([t, d], i) => <div className="card" key={t} data-reveal style={{ '--d': `${(i % 4) * 0.08}s` }}><div className="ic">0{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}
      </div></div></section>
      <CtaBand />
    </>
  );
}
