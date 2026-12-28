import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findProject } from "@/lib/projects";
import { dossiers, profile, projectLabel } from "@/data";
import { EmailLink } from "@/components/ui/Email";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Gallery from "@/components/gallery/Gallery";
import OrvanaInstagram from "@/components/gallery/OrvanaInstagram";
import Performance from "@/components/projects/Performance";
import { Share } from "@/components/projects/Share";
import { Dossier } from "@/components/projects/Dossier";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return dossiers.map(({ slug }) => ({ slug }));
}
async function resolveProject({ params }: Props) {
  const { slug } = await params;
  return findProject(slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const study = await resolveProject(props);
  const title = study.title + " | " + profile.name;
  const path = "/work/" + study.slug;
  const images = [{ url: path + "/opengraph-image", alt: title }];
  return {
    title,
    description: study.context,
    alternates: { canonical: path },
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
  const study = await resolveProject(props);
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
        <Share slug={study.slug} />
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
      <a className="case-top" href="#main">
        Back to top ↑
      </a>
    </main>
  );
}
