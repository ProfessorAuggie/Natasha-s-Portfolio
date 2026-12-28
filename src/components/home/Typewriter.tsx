import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import {
  Eye,
  MessageCircle,
  RotateCcw,
  MailOpen,
  MousePointerClick,
  Users,
  ChartNoAxesColumn,
} from "lucide-react";
import { writingSamples } from "@/data";
import { useSwipe } from "@/hooks/useSwipe";

const icons = {
  Reddit: [Eye, MessageCircle],
  Email: [MailOpen, MousePointerClick],
  LinkedIn: [Users, ChartNoAxesColumn],
};

function Keyboard() {
  return (
    <g stroke="var(--black)" strokeWidth="3">
      <path
        d="M143 330H457L492 433Q494 442 483 442H117Q106 442 108 433Z"
        fill="var(--black)"
      />
      {["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"].map((row, i) => (
        <g key={row} transform={`translate(300 ${348 + i * 30})`}>
          {Array.from(row, (letter, j) => (
            <g
              key={letter}
              transform={`translate(${(j - (row.length - 1) / 2) * (31 + i * 2)} 0)`}
            >
              <g
                className={j === 2 + i || j === 7 - i ? "strike" : undefined}
                style={{
                  animationDelay: `${0.37 + (j < 5 ? i : i + 3) * 0.047}s`,
                }}
              >
                <use href="#type-key" />
                <text
                  textAnchor="middle"
                  y="5"
                  fontSize="14"
                  fill="var(--black)"
                  stroke="none"
                >
                  {letter}
                </text>
              </g>
            </g>
          ))}
        </g>
      ))}
      <rect
        x="190"
        y="426"
        width="220"
        height="16"
        rx="6"
        fill="var(--cream)"
      />
      <path d="M129 401h37v14h-40zm305 0h37l3 14h-40z" fill="var(--accent)" />
    </g>
  );
}

function Machine() {
  return (
    <g stroke="var(--black)" strokeWidth="4" strokeLinejoin="round">
      <path d="M72 247h456" stroke="var(--cream)" strokeWidth="9" />
      <path d="M124 241l-21-45H45v12h47l15 40" fill="var(--cream)" />
      <rect
        x="62"
        y="229"
        width="25"
        height="40"
        rx="6"
        fill="var(--black)"
        stroke="var(--cream)"
        strokeWidth="2"
      />
      <rect
        x="513"
        y="229"
        width="25"
        height="40"
        rx="6"
        fill="var(--black)"
        stroke="var(--cream)"
        strokeWidth="2"
      />
      <rect
        x="99"
        y="228"
        width="402"
        height="43"
        rx="8"
        fill="var(--black)"
        stroke="var(--cream)"
        strokeWidth="2"
      />
      <path d="M112 239h376M112 252h376" stroke="#988e7e" strokeWidth="2" />
      <path d="M189 224v27m222-27v27" stroke="var(--cream)" strokeWidth="10" />
      <path
        d="M110 277Q110 254 130 254H470Q490 254 490 277L531 436V462Q531 480 511 480H89Q69 480 69 462V436Z"
        fill="#912e12"
        stroke="var(--ink)"
        strokeWidth="7"
      />
      <path
        d="M110 277Q110 254 130 254H470Q490 254 490 277L531 436V462Q531 480 511 480H89Q69 480 69 462V436Z"
        fill="none"
      />
      <path
        d="M109 275Q110 255 130 255H470Q490 255 491 275L531 436Q535 457 514 457H86Q65 457 69 436Z"
        fill="var(--accent)"
      />
      <path
        d="M119 276Q120 264 132 264H466M101 337L78 437"
        stroke="#ffac71"
        strokeWidth="4"
        fill="none"
      />
      <path d="M170 256Q300 367 430 256Z" fill="var(--black)" />
      <path d="M200 258Q300 341 400 258Z" fill="url(#type-hatch)" />
      <path d="M279 244h42l-12 35h-18z" fill="var(--cream)" />
      <circle
        cx="300"
        cy="299"
        r="22"
        fill="var(--black)"
        stroke="var(--cream)"
        strokeWidth="2"
      />
      <text
        x="300"
        y="305"
        fill="var(--cream)"
        stroke="none"
        textAnchor="middle"
        fontFamily="var(--serif)"
        fontStyle="italic"
        fontSize="18"
      >
        NP
      </text>
      <path d="M97 327H503" />
      <path d="M100 332H500L520 449H80Z" fill="url(#type-dots)" stroke="none" />
      <Keyboard />
    </g>
  );
}

export default function Typewriter() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.6 });
  const [take, replay] = useState(0);
  const [index, setIndex] = useState(0);
  const { channel, label, copy, metrics } = writingSamples[index];
  const [FirstIcon, SecondIcon] = icons[channel];
  // The short newsletter headline uses a narrower carriage for four lines.
  const lines = copy
    .match(channel === "LinkedIn" ? /.{1,11}(?:\s|$)/g : /.{1,21}(?:\s|$)/g)!
    .map((line) => line.trim());
  const swipe = useSwipe((direction) =>
    setIndex(
      (i) => (i + direction + writingSamples.length) % writingSamples.length,
    ),
  );
  return (
    <figure
      ref={ref}
      className="typewriter"
      data-play={visible || take > 0 || index !== 0}
    >
      <figcaption className="sr-only" aria-live="polite" aria-atomic="true">
        {label}. {copy} {metrics.join(" and ")}.
      </figcaption>
      <svg
        key={channel + take}
        {...swipe}
        aria-hidden="true"
        viewBox="0 0 600 526"
        fill="none"
        strokeLinecap="round"
      >
        <defs>
          <g id="type-key">
            <ellipse cy="3" rx="13" ry="12" fill="#837c6d" />
            <ellipse rx="13" ry="11" fill="var(--cream)" strokeWidth="2" />
          </g>
          <pattern
            id="type-dots"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3" cy="3" r="1.2" fill="currentColor" opacity=".32" />
          </pattern>
          <pattern
            id="type-hatch"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0v6" stroke="var(--cream)" strokeWidth="3" />
          </pattern>
          <clipPath id="type-roller">
            <path d="M100 0h400v243H100z" />
          </clipPath>
        </defs>
        <circle cx="300" cy="260" r="222" fill="url(#type-dots)" />
        <g
          transform="rotate(-6 300 260)"
          fontFamily="var(--mono)"
          fontWeight="500"
        >
          <g clipPath="url(#type-roller)">
            <g className="paper" fill="var(--black)">
              <path
                d="M139 253V39H424L461 76V253Z"
                fill="var(--cream)"
                stroke="var(--black)"
                strokeWidth="3"
              />
              <path
                d="M424 39v37h37Z"
                fill="#d4cab7"
                stroke="var(--black)"
                strokeWidth="3"
              />
              <text
                x="157"
                y="69"
                fontSize={channel === "LinkedIn" ? 16 : 17}
                letterSpacing="1.15"
                fill="var(--accent-on-light)"
              >
                {label.toUpperCase()}
              </text>
              <path
                d="M157 82H442"
                stroke="var(--black)"
                strokeDasharray="4 4"
              />
              {lines.map((line, i) => (
                <text
                  key={line}
                  x="157"
                  y={116 + i * 33}
                  fontSize="22.5"
                  className="typed-line"
                  style={{
                    animationDelay: `${0.38 + i * 0.69}s`,
                    animationTimingFunction: `steps(${line.length})`,
                  }}
                >
                  {line}
                </text>
              ))}
            </g>
          </g>
          <Machine />
        </g>
        <g stroke="var(--accent)" strokeWidth="5" className="ink-rays">
          <path d="M76 150L37 131m55 1L65 90m43 32-5-42M469 57l13-30m2 48 49-36m-39 54 38-7" />
        </g>
        <path
          d="M19 391q26-3 28-32 4 29 28 32-24 5-28 33-3-29-28-33ZM512 150q19-4 21-25 2 21 21 25-19 5-21 26-2-21-21-26Z"
          stroke="var(--ink)"
          strokeWidth="3"
        />
        <g transform="translate(10 268) rotate(-9)">
          <g className="response views">
            <path
              d="M0 14Q0 0 14 0H173Q187 0 187 14V49Q187 63 173 63H154L159 81 130 63H14Q0 63 0 49Z"
              fill="var(--black)"
              stroke="var(--cream)"
              strokeWidth="3"
            />
            <FirstIcon x="13" y="17" size="29" color="var(--cream)" />
            <text
              x="52"
              y="40"
              fontWeight="700"
              fontSize={channel === "Reddit" ? 23 : 19}
              fill="var(--cream)"
            >
              {metrics[0]}
            </text>
          </g>
        </g>
        <g transform="translate(378 240) rotate(8)">
          <g className="response comments">
            <path
              d="M0 14Q0 0 14 0H198Q212 0 212 14V49Q212 63 198 63H55L29 81 32 63H14Q0 63 0 49Z"
              fill="var(--cream)"
              stroke="var(--black)"
              strokeWidth="3"
            />
            <SecondIcon
              x="12"
              y="18"
              size="27"
              color="var(--black)"
              fill={channel === "Reddit" ? "var(--accent)" : "none"}
            />
            <text
              x="48"
              y="40"
              fontWeight="700"
              fontSize={channel === "LinkedIn" ? 19 : 22}
              fill="var(--black)"
            >
              {metrics[1]}
            </text>
          </g>
        </g>
      </svg>
      <div
        className="writing-switch"
        role="group"
        aria-label="Try a writing sample"
      >
        {writingSamples.map((sample, i) => (
          <button
            key={sample.channel}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {sample.channel}
          </button>
        ))}
        <button
          className="replay"
          onClick={() => replay((n) => n + 1)}
          aria-label="Replay typewriter animation"
        >
          <RotateCcw size={16} aria-hidden /> <span>Replay</span>
        </button>
      </div>
    </figure>
  );
}
