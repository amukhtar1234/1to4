import Link from 'next/link';
import Timeline from '@/components/Timeline';
import { PageHero, CtaBand } from '@/components/ui';
import { site, stats } from '@/lib/site';
export const metadata = { title: 'About', description: 'About 1 to 4 Limited, a Kano-based multi-sector technology company built on hands-on IT work, delivering systems for institutions and enterprises.', alternates: { canonical: '/about' } };

const story = [
  ['Foundation', 'Repair & procurement roots', 'Our founder, Abdullahi Mukhtar, began as a hands-on computer and phone repair technician, building product knowledge, supplier contacts and a reputation for solving problems others could not.'],
  ['Growth', 'Computer business centre', 'The repair background grew into a computer business centre in Kano: a hub for digital services, hardware sales and community computing support.'],
  ['First major contract', 'School of Hygiene, Kano State', 'We became official IT service provider to Kano State College of Health Sciences and Technology: school portal, computers and a fully networked ICT laboratory, delivered end to end.'],
  ['National reach', 'Federal & private sector', 'Platform work for the Office of the Speaker, House of Representatives, and 50-computer procurement for a petroleum company, enabled by our Lagos supplier network.'],
  ['Now', 'Building the next phase', 'Business-management systems, a real estate and tenant platform in development, an AI rainfall prediction system completed, an e-commerce channel launching and a team of 10+ professionals.'],
];
const values = [['Delivery first', 'We measure our worth by what we finish. Every project has a clear scope and we see it through.'], ['Real partnerships', 'Institutions trust us to act as an extension of their IT capacity, not just a supplier.'], ['Rooted locally', 'We understand Northern Nigerian institutions, supply chains and the way business is done.'], ['Building forward', 'We are honest about where we are and build every piece with the next phase in mind.']];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="A practical technology company from Kano.">{site.short} is a registered Nigerian company helping businesses and institutions solve operational problems with technology, across multiple sectors.</PageHero>
      <section className="sec"><div className="wrap two">
        <div><p className="eyebrow">Our journey</p><h2 className="h2">How we got here</h2>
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
