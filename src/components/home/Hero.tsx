import { ArrowDown, ArrowRight, FileText, Mail } from "lucide-react";
import { profile } from "@/data";
import { EmailLink } from "@/components/ui/Email";
import Recruiter from "./Recruiter";
import Typewriter from "./Typewriter";

export default function Hero({ resume }: { resume: () => void }) {
  return (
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
          <button className="secondary" aria-haspopup="dialog" onClick={resume}>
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
  );
}
