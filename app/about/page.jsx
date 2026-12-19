import Link from 'next/link';
import Timeline from '@/components/Timeline';
import { PageHero, CtaBand } from '@/components/ui';
import { site, stats } from '@/lib/site';
export const metadata = { title: 'About', description: 'About 1 to 4 Limited, a Kano-based multi-sector technology company built on hands-on IT work, delivering systems for institutions and enterprises.', alternates: { canonical: '/about' } };

const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.1to4.ng/' }, { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.1to4.ng/about' }] };

const story = [
  ['01', 'Technical Foundations', '1 to 4 Limited grew from practical experience in computer systems, IT services, hardware solutions and technical problem-solving. These foundations established our understanding of the technology infrastructure and operational systems that organisations depend on.'],
  ['02', 'Institutional Technology Delivery', 'We expanded into institutional technology projects, developing experience in digital platforms, computer infrastructure, networking and integrated ICT environments.\n\nA significant part of this experience has involved our technical partnership with the School of Hygiene in Kano, including work around its school portal, computing facilities and networked ICT laboratory.'],
  ['03', 'Enterprise Technology & Procurement', 'Our engagements have expanded across academic institutions, offices and private-sector organisations. We have undertaken technology supply and procurement projects involving computing equipment and related IT infrastructure, supporting organisations with their technology requirements.\n\nOur experience includes coordinating requirements, equipment sourcing and technology delivery across different organisational environments.'],
  ['04', 'Software Engineering & Digital Solutions', 'Building on our IT foundation, we have expanded into software engineering and digital product development.\n\nOur work and development focus include business management systems, custom applications, web platforms, operational software and data-driven technology initiatives.'],
  ['05', 'The Next Phase', 'We continue to strengthen our technical capabilities, build practical software solutions and develop the expertise required to serve businesses and institutions more effectively.\n\nOur direction is clear: build reliable technology that solves business problems and creates lasting value.'],
];
const values = [['Delivery first', 'We measure our worth by what we finish. Every project has a clear scope and we see it through.'], ['Real partnerships', 'Institutions trust us to act as an extension of their IT capacity, not just a supplier.'], ['Rooted locally', 'We understand Northern Nigerian institutions, supply chains and the way business is done.'], ['Building forward', 'We are honest about where we are and build every piece with the next phase in mind.']];

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHero eyebrow="About us" title="A practical technology company from Kano.">{site.short} is a registered Nigerian company helping businesses and institutions solve operational problems with technology, across multiple sectors.</PageHero>
      <section className="sec"><div className="wrap two">
        <div><p className="eyebrow">OUR JOURNEY</p><h2 className="h2">From practical IT experience to building technology solutions.</h2>
          <p className="lead" style={{ marginTop: '1rem', marginBottom: '2rem' }}>Our development has been shaped by hands-on technical experience, institutional partnerships and a growing commitment to delivering practical technology solutions for businesses and organisations.</p>
          <Timeline items={story} /></div>
        <div className="stick"><p className="eyebrow">How we operate</p><h2 className="h2">What drives us</h2>
          <div className="grid">{values.map(([t, d], i) => <div className="card" key={t} data-reveal style={{ '--d': `${i * 0.08}s` }}><h3>{t}</h3><p>{d}</p></div>)}</div>
          <div className="row"><Link className="btn btn-o" href="/team">Meet the team</Link></div></div>
      </div></section>
      <section className="sec alt"><div className="wrap">
        <div className="stats" data-reveal>{stats.map(([n, p, l]) => <div className="stat" key={l}><b><span data-count={n}>0</span>{p}</b><span>{l}</span></div>)}</div>
        <h2 className="h2" style={{ marginTop: '3rem' }} data-reveal>{site.slogan}</h2>
      </div></section>
      <CtaBand />
    </>
  );
}
