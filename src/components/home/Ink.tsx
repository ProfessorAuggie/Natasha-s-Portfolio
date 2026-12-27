export function ResultMark({
  kind,
}: {
  kind: "views" | "comments" | "growth";
}) {
  return (
    <svg
      viewBox="0 0 68 52"
      width="68"
      height="52"
      aria-hidden="true"
      fill="none"
      stroke="var(--ink)"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
    >
      {kind === "views" && (
        <>
          <path d="M4 29Q32-6 64 28Q33 59 4 29ZM15 12l-4-6m22 2V2m19 10 5-7" />
          <g className="ink-detail">
            <circle cx="34" cy="28" r="13" fill="var(--accent)" />
            <circle cx="34" cy="28" r="5" fill="var(--black)" stroke="none" />
            <circle cx="38" cy="24" r="2.7" fill="var(--cream)" stroke="none" />
          </g>
        </>
      )}
      {kind === "comments" && (
        <>
          <path
            d="M22 20q36-14 40 5 2 7-6 13l3 10-13-6q-29 1-24-22Z"
            fill="var(--accent)"
          />
          <g className="ink-detail">
            <path
              d="M11 33Q-9 9 24 5q25-2 22 18-2 11-22 11L8 44Z"
              fill="var(--surface)"
            />
            <path
              d="M15 20h.2m9-1h.2m9-1h.2"
              strokeWidth="5"
              stroke="var(--accent)"
            />
          </g>
        </>
      )}
      {kind === "growth" && (
        <>
          <path
            d="M9 45V35h10v10zm18 0V29h10v16zm18 0V21h10v24z"
            fill="var(--accent)"
          />
          <path className="ink-detail" d="M4 28Q31 23 60 4M43 5l18-2-4 14" />
        </>
      )}
    </svg>
  );
}

// A folded letter in the same two-ink style as the typewriter.
export function Letter() {
  return (
    <svg
      className="letter"
      aria-hidden="true"
      viewBox="0 0 420 340"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    >
      <g fill="none" stroke="var(--accent)" strokeWidth="4">
        <path d="M60 142l-27-8m40-8L44 98m47 14-8-28M331 68l18-28m-4 46 42-25m-37 43 28-5" />
        <path
          stroke="var(--ink)"
          strokeWidth="2.5"
          d="M357 243q15-3 19-23 3 19 17 23-14 4-17 23-4-19-19-23ZM50 57q14-2 16-18 3 16 16 18-13 4-16 19-3-16-16-19Z"
        />
      </g>
      <g transform="rotate(-8 210 185)" stroke="var(--black)">
        <path
          d="M73 145 195 46Q210 35 225 46L347 145V295H73Z"
          fill="var(--accent)"
          stroke="var(--ink)"
          strokeWidth="8"
        />
        <path d="M73 145 195 46Q210 35 225 46L347 145V295H73Z" fill="#942e12" />
        <g className="letter-paper">
          <rect
            x="97"
            y="86"
            width="226"
            height="175"
            fill="var(--cream)"
            rx="4"
          />
          <rect
            x="265"
            y="99"
            width="41"
            height="43"
            strokeDasharray="3 5"
            fill="var(--accent)"
          />
          <path
            d="M286 109q1 11 13 12-11 2-13 12-3-10-13-12 11-1 13-12"
            fill="var(--black)"
            stroke="none"
          />
          <path d="M114 109h58m-58 10h42" />
          <text
            x="210"
            y="175"
            fill="var(--black)"
            stroke="none"
            textAnchor="middle"
            fontFamily="var(--serif)"
            fontStyle="italic"
            fontSize="38"
          >
            Let’s talk.
          </text>
          <path d="M136 186q70-9 146-2l-112 7" stroke="var(--accent)" />
        </g>
        <path d="M73 145l137 93 137-93v150H73Z" fill="var(--accent)" />
        <path d="m73 295 122-87q15-10 30 0l122 87Z" fill="var(--accent)" />
        <path d="M86 283l108-77m38 15 86 62" stroke="#ffaf73" />
        <circle
          cx="210"
          cy="251"
          r="23"
          fill="var(--black)"
          stroke="var(--cream)"
          strokeWidth="2"
        />
        <path d="M200 261l20-20m-18 0h18v18" stroke="var(--cream)" />
      </g>
    </svg>
  );
}
