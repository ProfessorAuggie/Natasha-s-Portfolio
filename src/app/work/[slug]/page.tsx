import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dossiers, profile, projectLabel } from "@/data";
import { EmailLink } from "@/components/ui/Email";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Gallery from "@/components/projects/Gallery";
import OrvanaInstagram from "@/components/projects/OrvanaInstagram";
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
  return {
    title,
    description: study.context,
    alternates: { canonical: "/work/" + study.slug },
    openGraph: {
      title,
      description: study.context,
      images: ["/opengraph-image"],
    },
  };
}
export default async function Case(props: Props) {
  const study = await find(props);
  return (
    <main className="frame file">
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
      <h2 className="sr-only">Project details</h2>
      <Dossier study={study} />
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
