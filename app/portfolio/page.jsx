import { PageHero, CtaBand } from '@/components/ui';
import WorkGrid from '@/components/WorkGrid';
import { work } from '@/lib/site';
export const metadata = { title: 'Our Work', description: 'Institutional, commercial, business-system and research projects delivered by 1 to 4 Limited, with honest project status.', alternates: { canonical: '/portfolio' } };

const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.1to4.ng/' }, { '@type': 'ListItem', position: 2, name: 'Our Work', item: 'https://www.1to4.ng/portfolio' }] };

export default function Portfolio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHero eyebrow="Our work" title="Real work, real clients, real delivery.">Institutional engagements, commercial projects and internal development, each labelled with its true status.</PageHero>
      <section className="sec"><div className="wrap"><WorkGrid items={work} /></div></section>
      <CtaBand title="Have a project for us?" />
    </>
  );
}
