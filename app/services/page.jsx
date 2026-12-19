import { PageHero, CtaBand } from '@/components/ui';
import { services, groupLines, wa, site } from '@/lib/site';
export const metadata = { title: 'Services', description: 'Business software, website development, custom software, IT consulting, ICT infrastructure, hardware supply and agricultural consultancy from 1 to 4 Limited.', alternates: { canonical: '/services' } };

const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.1to4.ng/' }, { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.1to4.ng/services' }] };

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Technology Consulting',
  provider: { '@type': 'Organization', name: site.name, url: site.url },
  areaServed: 'NG',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Technology Services',
    itemListElement: services.map((s, i) => ({
      '@type': 'Offer',
      position: i + 1,
      itemOffered: {
        '@type': 'Service',
        name: s.title,
        description: s.text,
      }
    }))
  }
};

export default function Services() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PageHero eyebrow="Services" title="Technology services built around outcomes.">Four core service areas, backed by infrastructure, supply, agricultural and enterprise capabilities inside one group.</PageHero>
      <div className="wrap">
        {services.map((s) => (
          <section key={s.id} id={s.id} className="svc" style={{ scrollMarginTop: 90 }}>
            <div className="stick" data-reveal><div className="num">{s.n}</div><h2 className="h2">{s.title}</h2><p className="muted">{s.text}</p>
              <div className="row"><a className="btn btn-p" target="_blank" rel="noopener noreferrer" href={wa(`Hello 1 to 4 Limited, I'm interested in: ${s.title}.`)}>Discuss this service</a></div></div>
            <ul className="list" data-reveal style={{ '--d': '.1s' }}>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </section>
        ))}
      </div>
      <section id="group" className="sec alt" style={{ scrollMarginTop: 68 }}><div className="wrap">
        <p className="eyebrow" data-reveal>Across the group</p><h2 className="h2" data-reveal>More from 1 to 4 Limited</h2>
        <div className="grid" style={{ marginTop: '2rem' }}>{groupLines.map((g, i) => (
          <article key={g.id} className="card" data-reveal style={{ '--d': `${i * 0.08}s` }}><div className="ic">{g.icon}</div><h3>{g.title}</h3><p>{g.text}</p>
            <div className="row" style={{ marginTop: '1.2rem' }}><a className="btn btn-o" target="_blank" rel="noopener noreferrer" href={wa(`Hello 1 to 4 Limited, I'm interested in: ${g.title}.`)}>Enquire</a></div></article>))}</div>
      </div></section>
      <CtaBand />
    </>
  );
}
