import { PageHero, CtaBand } from '@/components/ui';
import WorkGrid from '@/components/WorkGrid';
import { work } from '@/lib/site';
export const metadata = { title: 'Our Work', description: 'Institutional, commercial, business-system and research projects delivered by 1 to 4 Limited, with honest project status.', alternates: { canonical: '/portfolio' } };

export default function Portfolio() {
  return (
    <>
      <PageHero eyebrow="Our work" title="Real work, real clients, real delivery.">Institutional engagements, commercial projects and internal development, each labelled with its true status.</PageHero>
      <section className="sec"><div className="wrap"><WorkGrid items={work} /></div></section>
      <CtaBand title="Have a project for us?" />
    </>
  );
}
