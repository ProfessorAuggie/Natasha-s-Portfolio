import { strengths } from "../data";

export default function StrengthGrid() {
  return (
    <div className="grid md:grid-cols-3 gap-4 text-toon-dark">
      {strengths.map(({ title, items }, i) => (
        <div
          key={title}
          className={
            "p-6 " + ["bg-toon-yellow", "bg-toon-purple", "bg-toon-green"][i]
          }
        >
          <h3 className="font-heading text-3xl mb-5">{title}</h3>
          <ul>
            {items.map((skill) => (
              <li key={skill} className="border-t border-black/25 py-2">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
