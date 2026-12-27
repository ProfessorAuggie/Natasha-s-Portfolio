import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dossiers, profile, projectLabel } from "@/data";
import { EmailLink } from "@/components/ui/Email";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Gallery from "@/components/projects/Gallery";
import OrvanaInstagram from "@/components/projects/OrvanaInstagram";
import Performance from "@/components/projects/Performance";
import { Save, Share } from "@/components/projects/ReadingList";
import { Dossier } from "@/components/projects/Dossier";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return dossiers.map(({ slug }) => ({ slug }));
}
async function find({ params }: Props) {
  const { slug } = await params;
  return dossiers.find((x) => x.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const study = await find(props);
  const title = study.title + " | " + profile.name;
  const path = "/work/" + study.slug;
  const images = [{ url: path + "/opengraph-image", alt: title }];
  return {
    title,
    description: study.context,
    alternates: { canonical: "/work/" + study.slug },
    openGraph: {
      title,
      description: study.context,
      images,
      url: path,
    },
    twitter: {
      title,
      description: study.context,
      card: "summary_large_image" as const,
      images,
    },
  };
}
export default async function Case(props: Props) {
  const study = await find(props);
  return (
    <main className="frame file" id="main">
      <div className="reading-progress" aria-hidden />
      <div className="file-toolbar">
        <Link href="/#projects">
          <ArrowLeft size={17} /> {profile.name} / {projectLabel}
        </Link>
        <ThemeToggle />
      </div>
      <p className="micro">
        {study.brand} · {study.category}
      </p>
      <h1>{study.title}</h1>
      <div className="study-actions">
        <Save slug={study.slug} />
        <Share slug={study.slug} />
      </div>
      <h2 className="sr-only">Project details</h2>
      <div className="journey" role="group" aria-label="Campaign journey">
        <a href="#step-research">01 Research</a>
        <a href="#step-strategy">02 Strategy</a>
        <a
          href={
            study.slug === "nykaa" ? "#step-execution" : "#step-my-contribution"
          }
        >
          03 Execution
        </a>
        <a
          href={
            study.slug === "nykaa" || study.slug === "traction-layer"
              ? "#step-outcome"
              : "#step-impact"
          }
        >
          {study.slug === "nykaa" ? "04 Proposal" : "04 Results"}
        </a>
      </div>
      <Dossier study={study} />
      {(study.slug === "grafiti" || study.slug === "ziply") && (
        <Performance slug={study.slug} />
      )}
      {study.slug === "orvana" && (
        <section aria-labelledby="orvana-ig-heading">
          <h2 id="orvana-ig-heading" className="sr-only">
            Orvana Instagram preview
          </h2>
          <OrvanaInstagram />
        </section>
      )}
      {study.slug !== "nykaa" && <Gallery slug={study.slug} />}
      <div className="actions">
        <EmailLink className="primary">Email Natasha</EmailLink>
        <a className="secondary" href={profile.resume} download>
          Download résumé
        </a>
      </div>
      <nav aria-label="More case studies">
        {dossiers
          .filter((x) => x.slug !== study.slug)
          .map((x) => (
            <Link key={x.slug} href={"/work/" + x.slug}>
              {x.brand}{" "}
              <ArrowUpRight size={16} className="inline-block" aria-hidden />
            </Link>
          ))}
      </nav>
    </main>
  );
}
