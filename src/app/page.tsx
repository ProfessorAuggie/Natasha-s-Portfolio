import { profile } from "@/data";
import InteractiveShell from "@/components/home/InteractiveShell";
import ProfileSchema from "@/components/home/ProfileSchema";
import {
  About,
  Contact,
  Insights,
  Projects,
  Section,
} from "@/components/home/Sections";
import CareerTimeline from "@/components/home/CareerTimeline";
import Skills from "@/components/home/Skills";
import Impact from "@/components/home/Impact";
import PixelCat from "@/components/motion/PixelCat";
import SkillsTicker from "@/components/motion/SkillsTicker";
import LocalTime from "@/components/home/LocalTime";
import Gallery from "@/components/gallery/Gallery";
import ResumePreview from "@/components/resume/ResumePreview";
import { portfolioMetadata } from "@preview/metadata";

export const metadata = portfolioMetadata;

export default function HomePage() {
  return (
    <>
      <ProfileSchema />
      <InteractiveShell resumePreview={<ResumePreview />}>
        <Projects />
        <SkillsTicker />
        <Impact />
        <About />
        <Gallery />
        <Section id="experience">
          <CareerTimeline />
        </Section>
        <Insights />
        <Section id="tools">
          <Skills />
        </Section>
        <Contact />
      </InteractiveShell>
      <footer className="frame">
        <span>
          {profile.location} · <LocalTime />
        </span>
        <a href="#main">Back to top ↑</a>
        <PixelCat />
      </footer>
    </>
  );
}
