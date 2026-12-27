"use client";

import { useState } from "react";
import { audience, emailCampaigns, redditPosts } from "@/data";

function Growth() {
  const [split, move] = useState(40);
  return (
    <div className="growth">
      <h3>LinkedIn audience</h3>
      <div className="growth-labels">
        {audience.map(({ label, display }) => (
          <span key={label}>
            {label} <strong>{display}</strong>
          </span>
        ))}
      </div>
      <div className="growth-compare">
        {audience.map(({ count, label }, index) => (
          <div
            aria-hidden
            key={label}
            style={{
              clipPath: index
                ? "inset(0 0 0 " + split + "%)"
                : "inset(0 " + (100 - split) + "% 0 0)",
            }}
          >
            <span style={{ height: (count / audience[1].count) * 100 + "%" }} />
          </div>
        ))}
        <b aria-hidden style={{ left: split + "%" }} />
        <input
          type="range"
          aria-label="Compare LinkedIn followers before and after"
          aria-valuetext={split + "% of the before chart visible"}
          value={split}
          onChange={(e) => move(e.target.valueAsNumber)}
        />
      </div>
      <p>Drag to compare follower counts on the same scale.</p>
    </div>
  );
}

export default function Performance({ slug }: { slug: "ziply" | "grafiti" }) {
  const [index, choose] = useState(0);
  const email = slug === "ziply";
  const labels = email ? ["Opens", "Clicks"] : ["Views", "Comments"];
  const rows = email
    ? emailCampaigns.map((item) => ({
        label: item.title,
        text: index ? item.clickRate.toFixed(2) + "%" : item.openRate,
      }))
    : redditPosts.map((item) => ({
        label: item.angle,
        text: index ? String(item.comments) : item.views,
      }));
  const values = rows.map(({ text }) =>
    text.endsWith("K") ? parseFloat(text) * 1000 : parseFloat(text),
  );
  const max = Math.max(...values);
  return (
    <div className="performance">
      {email && <Growth />}
      <div>
        <h3>{email ? "Email performance" : "Reddit discussions"}</h3>
        <div className="filters" role="group" aria-label="Chart metric">
          {labels.map((label, i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => choose(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <span className="sr-only">{labels[index]}</span>
          {rows.map(({ label, text }, i) => (
            <div key={label} className="chart-row">
              {label} <strong>{text}</strong>
              <span aria-hidden>
                <i style={{ width: (values[i] / max) * 100 + "%" }} />
              </span>
            </div>
          ))}
        </div>
        <p>
          {email
            ? "Rates from two separate sends. The longer bar marks the higher rate."
            : "Two separate posts in r/AskStatistics. Views are approximate."}
        </p>
      </div>
    </div>
  );
}
