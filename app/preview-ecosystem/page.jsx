import Link from 'next/link';
import { site, services, work, stats, sectors, rotating, layers, trusted, ventures, wa } from '@/lib/site';
import { WorkCard, CtaBand } from '@/components/ui';
import Rotator from '@/components/Rotator';
import VentureCard from '@/components/VentureCard';
import Timeline from '@/components/Timeline';
import ServiceTabs from '@/components/ServiceTabs';
import Faq from '@/components/Faq';
import NetworkCanvas from '@/components/NetworkCanvas';
import Showcase from '@/components/Showcase';
import Story from '@/components/Story';
import SectionRail from '@/components/SectionRail';

const steps = [['01', 'Understand', 'We study how your business actually runs before proposing anything.'], ['02', 'Design', 'We agree scope, screens and data so nothing is a surprise.'], ['03', 'Build', 'We deliver in stages you can see and test along the way.'], ['04', 'Support', 'We train your team and stay available after launch.']];
const rail = [['intro', 'Intro'], ['story', 'Why'], ['services', 'Services'], ['process', 'Process'], ['work', 'Work'], ['ecosystem', 'Ecosystem'], ['ventures', 'Ventures'], ['faq', 'FAQ']];

export default function Home() {
  return (
    <>
      <SectionRail items={rail} />
      <section id="intro" className="hero"><NetworkCanvas /><div className="wrap">
        <div>
          <p className="eyebrow" data-reveal>{site.tagline}</p>
          <h1 className="h1" data-reveal style={{ '--d': '.1s' }}>Technology solutions for <Rotator words={rotating} /></h1>
          <p className="lead" data-reveal style={{ '--d': '.2s' }}>1 to 4 Limited is a Nigerian technology company. We engineer business-management systems, websites, custom software and AI tools, and deploy the infrastructure that keeps them running, across every sector we serve.</p>
          <div className="row" data-reveal style={{ '--d': '.3s' }}>
            <Link className="btn btn-p" href="/solutions">Explore solutions</Link>
            <a className="btn btn-o" target="_blank" rel="noopener noreferrer" href={wa("Hello 1 to 4 Limited, I'd like to talk about my business.")}>Chat on WhatsApp</a>
            <a className="btn btn-o" href={`tel:${site.phones[0][1]}`}>Call {site.phones[0][0]}</a>
          </div>
        </div>
        <div data-reveal style={{ '--d': '.25s' }}><Showcase /></div>
      </div></section>

      <div className="marq" aria-hidden="true"><div>{[...sectors, ...sectors].map((s, i) => <span key={i}>{s}</span>)}</div></div>

      <section className="sec"><div className="wrap">
        <div className="stats" data-reveal>{stats.map(([n, p, l]) => <div className="stat" key={l}><b><span data-count={n}>0</span>{p}</b><span>{l}</span></div>)}</div>
        <p className="eyebrow" style={{ marginTop: '2.5rem' }} data-reveal>Institutions and clients we have served</p>
        <div className="trust" data-reveal>{trusted.map((t) => <span key={t}>{t}</span>)}</div>
      </div></section>

      <Story />

      <section id="services" className="sec alt"><div className="wrap">
        <p className="eyebrow" data-reveal>What we do</p><h2 className="h2" data-reveal>Four core service areas</h2>
        <div data-reveal><ServiceTabs items={services} /></div>
        <p className="muted" style={{ marginTop: '1.5rem' }}>Plus ICT infrastructure, hardware supply, agricultural consultancy and enterprise operations. <Link className="hl" href="/services#group">See all</Link></p>
      </div></section>

      <section id="process" className="sec"><div className="wrap two">
        <div className="stick"><p className="eyebrow" data-reveal>How we work</p><h2 className="h2" data-reveal>From problem to a working system</h2>
          <p className="lead" data-reveal>A simple, transparent process, so you always know what is being built and why.</p></div>
        <Timeline items={steps} />
      </div></section>

      <section id="work" className="sec alt"><div className="wrap">
        <p className="eyebrow" data-reveal>Track record</p><h2 className="h2" data-reveal>Selected projects</h2>
        <div className="grid" style={{ marginTop: '2rem' }}>{[work[0], work[2], work[4]].map((w, i) => <WorkCard key={w.title} w={w} i={i} />)}</div>
        <div className="row"><Link className="btn btn-o" href="/portfolio">View all projects</Link></div>
      </div></section>

      <section id="ecosystem" className="sec"><div className="wrap">
        <p className="eyebrow" data-reveal>The group</p><h2 className="h2" data-reveal>The 1 to 4 ecosystem</h2>
        <p className="lead" data-reveal>Four layers working together, so the software you buy is backed by the hardware, advice and operations behind it.</p>
        <div className="orbit" data-reveal style={{ '--d': '.1s' }}>
          <div className="rings" aria-hidden="true" />
          <div className="hub" aria-hidden="true"><span className="hub-text">1 TO 4 CORE</span></div>
          <div className="orbit-card" style={{ '--i': 0, '--d': '.15s', left: '50%', top: '18%', transform: 'translate(-50%,-50%)' }}>
            <div className="card-face"><div className="card-icon">⚙</div><h3>Software</h3><p>Business systems, websites, custom software and AI tools.</p></div>
          </div>
          <div className="orbit-card" style={{ '--i': 1, '--d': '.2s', left: '82%', top: '50%', transform: 'translate(-50%,-50%)' }}>
            <div className="card-face"><div className="card-icon">🖥</div><h3>Infrastructure</h3><p>Networks, ICT labs, hardware and device supply, IT service.</p></div>
          </div>
          <div className="orbit-card" style={{ '--i': 2, '--d': '.25s', left: '50%', top: '82%', transform: 'translate(-50%,-50%)' }}>
            <div className="card-face"><div className="card-icon">◈</div><h3>Advisory</h3><p>IT consulting, process analysis and agricultural consultancy.</p></div>
          </div>
          <div className="orbit-card" style={{ '--i': 3, '--d': '.3s', left: '18%', top: '50%', transform: 'translate(-50%,-50%)' }}>
            <div className="card-face"><div className="card-icon">🏢</div><h3>Operations</h3><p>Computer business centre, medicines store and drinks outlet.</p></div>
          </div>
        </div>
      </div></section>

      <section id="ventures" className="sec alt"><div className="wrap">
        <p className="eyebrow" data-reveal>Digital ventures</p><h2 className="h2" data-reveal>Powered by 1 to 4</h2>
        <p className="lead" data-reveal>Group businesses and client sites we build, host, and support — live on the web.</p>
        <div className="grid" style={{ marginTop: '2rem' }}>{ventures.map((v, i) => <VentureCard key={v.id} v={v} i={i} />)}</div>
      </div></section>

      <section id="faq" className="sec alt"><div className="wrap">
        <p className="eyebrow" data-reveal>Questions</p><h2 className="h2" data-reveal>Before you get in touch</h2>
        <Faq />
      </div></section>
      <CtaBand />
    </>
  );
}
