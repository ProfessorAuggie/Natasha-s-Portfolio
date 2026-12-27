import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  FileText,
  Mail,
} from "lucide-react";
import { numberStrip, profile, results } from "@/data";
import Recruiter from "./Recruiter";
import Comparison from "./Comparison";
import { ResultMark } from "./Ink";
import Typewriter from "./Typewriter";
import SkillsTicker from "../motion/SkillsTicker";
import { EmailLink } from "@/components/ui/Email";
import { CountUp } from "@/components/ui/Motion";

function Impact() {
  return (
    <section id="impact" className="frame impact-strip" aria-label="Results">
      <h2 className="sr-only">Results</h2>
      <div className="stats-strip" data-count={numberStrip.length}>
        {numberStrip.map(({ value, label, slug, mark }) => (
          <a
            key={label}
            href={"/work/" + slug}
            className="stat-item"
            aria-label={value + " " + label}
          >
            <div className="stat-top">
              <CountUp value={value} />
              <ResultMark kind={mark} />
            </div>
            <span className="stat-label">{label}</span>
          </a>
        ))}
      </div>
      <div className="impact-comparisons">
        {results.map((result) => (
          <div key={result.slug} className="impact-card">
            <a href={"/work/" + result.slug}>
              <span className="micro">
                {result.brand}
                <span>
                  Case study <ArrowUpRight size={16} aria-hidden />
                </span>
              </span>
            </a>
            <Comparison slug={result.slug} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Hero({ resume }: { resume: () => void }) {
  return (
    <>
      <section className="hero frame">
        <div className="intro">
          <p className="micro identity">
            <span /> {profile.role}
          </p>
          <h1>
            {profile.name.split(" ")[0]}{" "}
            <em>
              {profile.name.split(" ").slice(1).join(" ")}
              <svg
                aria-hidden
                viewBox="0 0 360 28"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  pathLength="1"
                  d="M3 22 Q128 -1 349 6 Q361 8 350 10 Q174 13 57 26 Q219 3 336 8"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </h1>
          <p className="pitch">{profile.headline}</p>
          <p className="specialties">{profile.specialties}</p>
          <p className="lead">{profile.intro}</p>
          <div className="actions">
            <EmailLink className="primary">
              Hire me <Mail aria-hidden />
            </EmailLink>
            <a className="secondary projects-action" href="#projects">
              View projects <ArrowDown aria-hidden />
            </a>
            <button
              className="secondary"
              aria-haspopup="dialog"
              onClick={resume}
            >
              View resume <FileText aria-hidden />
            </button>
            <a className="secondary contact-action" href="#contact">
              Get in touch <ArrowRight aria-hidden />
            </a>
          </div>
          <a className="availability" href="#contact">
            <i /> {profile.availability}
          </a>
          <Recruiter resume={resume} />
        </div>
        <Typewriter />
      </section>
      <SkillsTicker />
      <Impact />
    </>
  );
}
