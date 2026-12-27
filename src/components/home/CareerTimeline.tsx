import { ArrowUpRight, ChevronDown } from "lucide-react";
import { experience } from "@/data";

export default function CareerTimeline() {
  const detailed = experience.filter((entry) => !entry.compact);
  const compact = experience.filter((entry) => entry.compact);
  return (
    <>
      <div className="disclosures">
        {detailed.map(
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
              <div className="detail-body">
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
                  <div className="detail-links">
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
      {compact.length > 0 && (
        <div className="compact-roles-wrap">
          <h3 className="micro">Earlier roles & leadership</h3>
          <div className="compact-roles">
            {compact.map(({ company, role, timeline, body, contributions }) => (
              <details key={company + role}>
                <summary>
                  <span className="compact-role">
                    <strong>{role}</strong>, {company}
                  </span>
                  <span className="compact-meta">
                    <span className="micro">{timeline}</span>
                    <ChevronDown size={17} aria-hidden />
                  </span>
                </summary>
                <div className="compact-detail-body">
                  <p>{body}</p>
                  <ul>
                    {contributions.map(({ title, detail }) => (
                      <li key={title}>
                        <strong>{title}</strong>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
