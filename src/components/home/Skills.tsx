"use client";
import { useState } from "react";
import { arsenal } from "@/data";

export default function Skills() {
  const [active, set] = useState(0);
  return (
    <div className="arsenal">
      <div className="filters">
        {arsenal.map(([name], i) => (
          <button key={name} aria-pressed={active === i} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <div key={active} className="network" aria-live="polite">
        <h3>{arsenal[active][1]}</h3>
        <ul>
          {arsenal[active].slice(2).map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
