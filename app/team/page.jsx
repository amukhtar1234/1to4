import { PageHero, CtaBand } from '@/components/ui';
import { team, site } from '@/lib/site';
export const metadata = { title: 'Team', description: 'Meet the practitioners, engineers, advisors and operators behind 1 to 4 Limited.', alternates: { canonical: '/team' } };

const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.1to4.ng/' }, { '@type': 'ListItem', position: 2, name: 'Team', item: 'https://www.1to4.ng/team' }] };

const teamSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  employee: team.flatMap(g => g.people.map(p => ({
    '@type': 'Person',
    name: p.name,
    jobTitle: p.role,
    worksFor: { '@type': 'Organization', name: site.name },
    knowsAbout: p.tags,
    description: p.bio.split('\n\n')[0],
  })))
};

function Bio({ bio }) {
  return (
    <>
      {bio.split('\n\n').map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </>
  );
}

export default function Team() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }} />
      <PageHero eyebrow="The people" title="A multi-disciplinary team of practitioners.">Each person here was chosen for what they can actually do, not just what they studied.</PageHero>
      {team.map((g, gi) => (
        <section key={g.group} className={`sec ${gi % 2 ? 'alt' : ''}`}><div className="wrap">
          <p className="eyebrow" data-reveal>{g.group}</p>
          <div className="grid" style={{ marginTop: '1rem' }}>{g.people.map((p, i) => (
            <article key={p.name} className="card" data-reveal style={{ '--d': `${(i % 3) * 0.1}s` }}>
              <div className="person"><div className="avatar">{p.ini}</div><div><strong>{p.name}</strong><small>{p.role}</small></div></div>
              <Bio bio={p.bio} /><div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div></article>))}</div>
        </div></section>
      ))}
      <CtaBand title="Want to work with us?" />
    </>
  );
}
