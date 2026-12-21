import { useState } from "react";
import { examples, profile } from "../data";
export default function WritingSample() {
  const [index, select] = useState(0);
  const example = examples[index];
  return (
    <section
      className="editorial-section max-w-7xl mx-auto px-6 lg:px-10"
      id="writing"
    >
      <p className="editorial-kicker">
        AI-assisted writing exercise · Fictional product
      </p>
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="editorial-section-title">
            One idea.
            <br />
            Three channels.
          </h2>
          <p className="max-w-md text-lg my-6">{profile.exercise}</p>
          <div
            role="group"
            aria-label="Writing samples"
            className="flex gap-2 flex-wrap"
          >
            {examples.map(({ channel }, i) => (
              <button
                key={channel}
                aria-pressed={i === index}
                onClick={() => select(i)}
                className="border border-current px-4 py-3 font-bold rounded selectable"
              >
                {channel}
              </button>
            ))}
          </div>
        </div>
        <article
          aria-live="polite"
          className="p-6 sm:p-10 sample border border-current/20"
        >
          <p className="text-sm mb-6 italic">{example.aim}</p>
          <h3 className="font-bold text-2xl mb-5">{example.headline}</h3>
          <p className="whitespace-pre-line leading-relaxed">{example.copy}</p>
        </article>
      </div>
    </section>
  );
}
