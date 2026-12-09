import Link from 'next/link';
import { site, nav, services, wa } from '@/lib/site';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <div className="logo" style={{ marginBottom: '.7rem' }}>1<b>TO</b>4 LIMITED</div>
            <p className="muted" style={{ maxWidth: 320, fontSize: '.9rem' }}>A multi-sector technology company delivering business systems, software, websites and digital transformation from {site.location}.</p>
            <p className="muted" style={{ marginTop: '.8rem', fontStyle: 'italic' }}>{site.slogan}</p>
          </div>
          <div><h4>Explore</h4><ul>{[...nav, ['Contact', '/contact']].map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
          <div><h4>Services</h4><ul>{services.map((s) => <li key={s.id}><Link href={`/services#${s.id}`}>{s.title.split(' & ')[0]}</Link></li>)}</ul></div>
          <div><h4>Contact</h4><ul>
            {site.phones.map(([l, t]) => <li key={t}><a href={`tel:${t}`}>{l}</a></li>)}
            <li><a href={wa('Hello 1 to 4 Limited')} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
            <li>{site.location}</li></ul></div>
        </div>
        <div className="fb"><span>&copy; {new Date().getFullYear()} {site.name}. Registered in Nigeria.</span><span>{site.tagline}</span></div>
      </div>
    </footer>
  );
}
