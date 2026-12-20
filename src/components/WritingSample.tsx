import { useState } from "react";

const examples = [
  {
    channel: "LinkedIn",
    aim: "Give a founder a story that starts with a familiar frustration.",
    headline:
      "The meeting ended at 10. Why did the follow-up take until lunch?",
    copy: "Three pages of notes. Two people who remember the decision differently. And one very quiet group chat.\n\nHere’s a small experiment for your next meeting. Ask your AI assistant for three lines: what changed, who owns it, and when it’s due. Read those lines back before anyone leaves.\n\nWhich line would your team struggle to fill in?",
  },
  {
    channel: "Email",
    aim: "Show a new user one thing to try in their first meeting.",
    headline: "Subject: Turn your last meeting into a three-line plan",
    copy: "Open yesterday’s transcript and ask your assistant to list each decision, its owner and the deadline.\n\nSee a blank? That’s the first question to ask your team. Once everyone agrees, share the plan in the project thread.\n\nTry it on your last transcript.",
  },
  {
    channel: "Reddit",
    aim: "Learn how teams handle handoffs without pitching a product.",
    headline:
      "How do you make sure someone actually owns the next step after a call?",
    copy: "I’m curious about the gap between “we agreed on this” and “I’m doing this by Friday.”\n\nDoes your team assign tasks live, send a recap afterwards, or use something else? What’s the smallest change that’s actually stuck?",
  },
];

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
          <p className="max-w-md text-lg my-6">
            The brief is to introduce an AI meeting assistant to busy teams.
            Here’s how the message changes for each channel.
          </p>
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
                className="border border-current px-4 py-3 font-bold rounded aria-pressed:bg-toon-yellow aria-pressed:text-toon-dark"
              >
                {channel}
              </button>
            ))}
          </div>
        </div>
        <article
          aria-live="polite"
          className="p-6 sm:p-10 bg-white dark:bg-[#102820] rounded border border-current/20"
        >
          <p className="text-sm mb-6 italic">{example.aim}</p>
          <h3 className="font-bold text-2xl mb-5">{example.headline}</h3>
          <p className="whitespace-pre-line leading-relaxed">{example.copy}</p>
        </article>
      </div>
    </section>
  );
}
