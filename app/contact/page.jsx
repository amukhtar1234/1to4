import { PageHero } from '@/components/ui';
import ContactForm from '@/components/ContactForm';
import Faq from '@/components/Faq';
import { site, actions, wa } from '@/lib/site';
export const metadata = { title: 'Contact', description: 'Call, WhatsApp or message 1 to 4 Limited in Kano, Nigeria about websites, business systems, software demos and IT consulting.', alternates: { canonical: '/contact' } };

const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.1to4.ng/' }, { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://www.1to4.ng/contact' }] };

export default function Contact() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHero eyebrow="Contact" title="Let's talk about your business.">Call us, message on WhatsApp, or send the form. We give straight answers.</PageHero>
      <section className="sec"><div className="wrap two">
        <div data-reveal><h2 className="h2">Reach us directly</h2>
          <ul className="list" style={{ marginBottom: '1.5rem' }}>
            {site.phones.map(([l, t]) => <li key={t}><a className="hl" href={`tel:${t}`}>{l}</a></li>)}
            {site.email && <li><a className="hl" href={`mailto:${site.email}`}>{site.email}</a></li>}
            <li>{site.name}, {site.location}</li></ul>
          <div className="row" style={{ flexDirection: 'column', alignItems: 'flex-start', marginTop: 0 }}>
            {actions.map((a, i) => <a key={a.label} className={`btn ${i ? 'btn-o' : 'btn-p'}`} target="_blank" rel="noopener noreferrer" href={wa(a.msg)}>{a.label}</a>)}
          </div></div>
        <div className="card" data-reveal style={{ '--d': '.1s' }}><h2 className="h2" style={{ fontSize: '1.5rem' }}>Send a message</h2><ContactForm /></div>
      </div></section>
      <section className="sec alt"><div className="wrap"><p className="eyebrow">Questions</p><h2 className="h2">Common questions</h2><Faq /></div></section>
    </>
  );
}
