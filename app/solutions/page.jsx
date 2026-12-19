import { PageHero, CtaBand } from '@/components/ui';
import { solutions, wa } from '@/lib/site';
export const metadata = { title: 'Solutions', description: 'POS, inventory, wholesale, administration and AI systems for Nigerian businesses. Request a demonstration from 1 to 4 Limited.', alternates: { canonical: '/solutions' } };

const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.1to4.ng/' }, { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://www.1to4.ng/solutions' }] };

export default function Solutions() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHero eyebrow="Solutions" title="Business systems built for how you trade.">Proven building blocks for the most common operational problems, tailored to your business.</PageHero>
      <section className="sec"><div className="wrap"><div className="grid">
        {solutions.map((s, i) => (
          <article key={s.title} className="card" data-reveal style={{ '--d': `${(i % 3) * 0.1}s` }}><h3>{s.title}</h3><p>{s.text}</p>
            <p style={{ marginTop: '.8rem', fontSize: '.85rem' }}><strong>Best for:</strong> <span className="muted">{s.who}</span></p>
            <div className="row" style={{ marginTop: '1.2rem' }}><a className="btn btn-o" target="_blank" rel="noopener noreferrer" href={wa(`Hello 1 to 4 Limited, I'd like a demonstration of: ${s.title}.`)}>Request a demo</a></div></article>
        ))}
      </div></div></section>
      <CtaBand />
    </>
  );
}
