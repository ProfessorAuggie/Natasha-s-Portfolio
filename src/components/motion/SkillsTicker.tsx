import { arsenal } from "@/data";

export default function SkillsTicker() {
  const items = arsenal.flatMap((group) => group.slice(2));
  return (
    <div
      className="skills-ticker"
      role="region"
      aria-label="Skills and platforms"
    >
      <div className="ticker-track">
        <ul>
          {items.map((item) => (
            <li key={item}>
              {item}
              <span aria-hidden="true">✦</span>
            </li>
          ))}
        </ul>
        <ul aria-hidden="true">
          {items.map((item) => (
            <li key={item + "-copy"}>
              {item}
              <span>✦</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
