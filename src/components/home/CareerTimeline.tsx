import { ArrowUpRight, ChevronDown } from "lucide-react";
import { experience } from "../../data";

export default function CareerTimeline() {
  return (
    <div id="experience">
      <h3>Career timeline</h3>
      {experience.map(
        ({ company, role, timeline, body, contributions, links }) => (
          <details key={company + role}>
            <summary>
              <span className="micro">{timeline}</span>
              <span className="position">
                <strong>{role}</strong>
                <span>{company}</span>
              </span>
              <ChevronDown size={21} aria-hidden />
            </summary>
            <div className="role-details">
              <p>{body}</p>
              <ul>
                {contributions.map(({ title, detail }) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    {detail}
                  </li>
                ))}
              </ul>
              {links && (
                <div className="role-links">
                  {links.map(([title, href]) => (
                    <a key={href} href={href}>
                      {title}
                      <ArrowUpRight size={15} aria-hidden />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </details>
        ),
      )}
    </div>
  );
}
