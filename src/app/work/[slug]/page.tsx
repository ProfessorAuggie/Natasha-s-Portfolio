import { projects, nykaaPitchDeckUrl } from "../../../data";
import thumbnail from "../../../../assets/images/nykaa-pitch-deck-thumbnail.jpeg";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "../../../caseStudies";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return study
    ? { title: study.title + " | Natasha Pandey", description: study.context }
    : {};
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return (
    <main className="max-w-6xl mx-auto px-6 lg:px-10 py-16">
      <Link href="/#case-studies" className="font-bold underline">
        Back to portfolio
      </Link>
      <p className="mt-12 uppercase tracking-widest font-bold text-toon-pink">
        {study.brand} / {study.category}
      </p>
      <h1 className="editorial-section-title my-8">{study.title}</h1>
      <section className="border-t border-current py-10">
        <h2 className="font-heading text-4xl mb-4">The brief</h2>
        <p>{study.context}</p>
      </section>
      <section className="border-t-2 border-toon-dark py-8">
        <h2 className="font-heading text-4xl mb-4">Strategy</h2>
        <ul className="list-disc pl-6 space-y-3">
          {study.approach.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="bg-toon-yellow text-toon-dark p-8 md:p-12">
        <h2 className="font-heading text-4xl mb-4">
          {slug === "nykaa" ? "Concept deliverables" : "Results"}
        </h2>
        <p>{study.outcome}</p>
      </section>
      {slug === "nykaa" && (
        <a
          className="flex flex-wrap gap-5 items-center mt-8 font-bold underline"
          href={nykaaPitchDeckUrl}
          download
        >
          <img className="w-48" alt="" src={thumbnail.src} />
          Download campaign deck (PPTX, 9 MB)
        </a>
      )}
      {slug === "orvana" && (
        <figure
          id="reel"
          className="grid sm:grid-cols-2 gap-6 mt-10 items-center"
        >
          <video
            controls
            playsInline
            preload="none"
            poster={projects[1].image}
            className="aspect-[9/16] w-full max-w-sm"
            src="/orvana.mp4"
            aria-label="Orvana sample sale reel"
          />
          <figcaption>
            <h2 className="font-heading text-4xl mb-4">Orvana sample sale</h2>
            <p>
              A short fashion reel for the collection.{" "}
              <Link href="/#creative" className="underline">
                Browse campaign stills
              </Link>
            </p>
          </figcaption>
        </figure>
      )}
      <div className="flex flex-wrap gap-4 mt-10">
        <a
          href="mailto:natashapandey2611@gmail.com"
          className="editorial-cta bg-toon-yellow text-toon-dark"
        >
          Email Natasha
        </a>
        <a
          className="editorial-cta border border-current"
          href="/natasha-pandey-resume.pdf"
          download
        >
          Download résumé
        </a>
      </div>
      <nav
        aria-label="More case studies"
        className="mt-16 border-t border-current pt-8"
      >
        <h2 className="font-heading text-4xl mb-6">More case studies.</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {caseStudies
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="border border-current p-5"
              >
                <p className="editorial-kicker">{item.brand}</p>
                <p className="font-heading text-3xl">{item.title}</p>
              </Link>
            ))}
        </div>
      </nav>
    </main>
  );
}
