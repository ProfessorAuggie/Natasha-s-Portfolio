import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies } from '../../../caseStudies';

export function generateStaticParams() {
  return caseStudies.map(study => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find(item => item.slug === slug);
  return study ? { title: study.title + ' | Natasha Pandey', description: study.context } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find(item => item.slug === slug);
  if (!study) notFound();
  return <main className="max-w-6xl mx-auto px-6 lg:px-10 py-16">
    <Link href="/#case-studies" className="font-bold underline">Back to portfolio</Link>
    <p className="mt-12 uppercase tracking-widest font-bold text-toon-pink">{study.brand} / {study.category}</p>
    <h1 className="editorial-section-title my-8">{study.title}</h1>
    <section className="border-t border-current py-10"><h2 className="font-heading text-4xl mb-4">Context</h2><p>{study.context}</p></section>
    <section className="border-t-2 border-toon-dark py-8"><h2 className="font-heading text-4xl mb-4">Approach</h2><ul className="list-disc pl-6 space-y-3">{study.approach.map(item => <li key={item}>{item}</li>)}</ul></section>
    <section className="bg-toon-yellow text-toon-dark p-8 md:p-12"><h2 className="font-heading text-4xl mb-4">Outcome</h2><p>{study.outcome}</p></section>
  <nav aria-label="More case studies" className="mt-16 border-t border-current pt-8"><h2 className="font-heading text-4xl mb-6">More work.</h2><div className="grid sm:grid-cols-2 gap-4">{caseStudies.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/work/${item.slug}`} className="border border-current p-5"><p className="editorial-kicker">{item.brand}</p><p className="font-heading text-3xl">{item.title} ↗</p></Link>)}</div></nav></main>;
}
