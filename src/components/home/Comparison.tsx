import { useRef, useState } from "react";
import { ArrowUpRight, MousePointerClick, RotateCcw } from "lucide-react";
import { comparisons } from "@/data";
import Modal from "@/components/ui/Modal";

type Campaign = keyof typeof comparisons;

export default function Comparison({ slug }: { slug: Campaign }) {
  const [open, setOpen] = useState(false);
  const comparison = comparisons[slug];
  return (
    <>
      <button
        className="compare-trigger"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <MousePointerClick size={19} aria-hidden /> {comparison.question}
      </button>
      <Modal
        title={comparison.title}
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="max-w-2xl"
      >
        <Compare slug={slug} />
      </Modal>
    </>
  );
}

function Compare({ slug }: { slug: Campaign }) {
  const { question, context, choices, insight } = comparisons[slug];
  const [pick, setPick] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const maximum = Math.max(...choices.map((choice) => choice.score));
  const revealed = pick !== null;
  const selection = pick === null ? undefined : choices[pick];
  function select(index: number | null) {
    setPick(index);
    heading.current?.focus({ preventScroll: true });
    heading.current
      ?.closest("dialog")
      ?.scrollTo({ top: 0, behavior: "instant" });
  }
  return (
    <div className="comparison">
      <h3 tabIndex={-1} ref={heading}>
        {question}
      </h3>
      <p role="status">
        {!revealed
          ? context
          : selection
            ? `You picked “${selection.label}”. ${selection.score === maximum ? "That one came out ahead." : "The other one came out ahead."}`
            : "Here are both results."}
      </p>
      <div className="choices">
        {choices.map(({ label, copy, score, value, detail, proof, link }, i) =>
          revealed ? (
            <div
              key={label}
              className={
                pick === i ? "comparison-result chosen" : "comparison-result"
              }
            >
              <div className="micro">{label}</div>
              <strong>{value}</strong>
              <div className="track" aria-hidden>
                <div style={{ width: (score / maximum) * 100 + "%" }} />
              </div>
              <p>{detail}</p>
              {(slug === "ziply" || i === 0) && (
                <a href={proof} target="_blank" rel="noreferrer">
                  {link}
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              )}
            </div>
          ) : (
            <button key={label} onClick={() => select(i)}>
              <span className="micro">
                {String.fromCharCode(65 + i)} / {label}
              </span>
              <q>{copy}</q>
            </button>
          ),
        )}
      </div>
      {revealed ? (
        <>
          <p className="takeaway">{insight}</p>
          <div className="actions">
            <a className="primary" href={"/work/" + slug}>
              Read case study <ArrowUpRight aria-hidden />
            </a>
            <button className="secondary" onClick={() => select(null)}>
              <RotateCcw aria-hidden /> Try again
            </button>
          </div>
        </>
      ) : (
        <button className="reveal" onClick={() => select(-1)}>
          Skip to results
        </button>
      )}
    </div>
  );
}
