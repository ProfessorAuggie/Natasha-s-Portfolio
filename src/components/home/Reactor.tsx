import { memo } from "react";
const repeat = (count: number, draw: (i: number) => React.ReactNode) =>
  Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${(i * 360) / count})`}>
      {draw(i)}
    </g>
  ));

export default memo(function Reactor() {
  return (
    <svg
      viewBox="-320 -320 640 640"
      className="reactor"
      fill="none"
      aria-hidden="true"
      stroke="#53e6ff"
    >
      <defs>
        <radialGradient id="plasma">
          <stop stopColor="#fff" />
          <stop offset=".45" stopColor="#e8ffff" />
          <stop offset=".72" stopColor="#80faff" />
          <stop offset=".94" stopColor="#00caff" />
          <stop offset="1" stopColor="#006590" />
        </radialGradient>
        <linearGradient id="steel" x2=".8" y2="1">
          <stop stopColor="#b8deea" />
          <stop offset=".24" stopColor="#314b5c" />
          <stop offset=".5" stopColor="#090e17" />
          <stop offset=".78" stopColor="#587281" />
          <stop offset="1" stopColor="#0f1924" />
        </linearGradient>
        <linearGradient id="crimson" x2="0" y2="1">
          <stop stopColor="#ff8978" />
          <stop offset=".08" stopColor="#c92e27" />
          <stop offset=".43" stopColor="#6e1211" />
          <stop offset=".76" stopColor="#2c0909" />
          <stop offset="1" stopColor="#ca4831" />
        </linearGradient>
        <filter id="bloom" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <path
          id="blade"
          d="M-42 -197 Q0 -206 42 -197 L37 -184 24 -171 H-24 L-37 -184Z"
          fill="url(#crimson)"
          stroke="#ed7259"
          strokeWidth=".65"
        />
        <path
          id="coil"
          d="M-25 -153 Q0 -158 25 -153 L17 -116 Q0 -120 -17 -116Z"
          fill="url(#plasma)"
          stroke="#efffff"
          strokeWidth="2"
        />
      </defs>
      <g opacity=".42" strokeWidth=".8">
        {[305, 280, 259, 230, 211].map((r) => (
          <circle key={r} r={r} />
        ))}
        {repeat(8, () => (
          <path d="M0 -316V-245 M-5 -298H5 M-4 -286H4" />
        ))}
      </g>
      <g className="spin">
        <circle
          r="294"
          strokeDasharray="1 6.697"
          strokeWidth="7"
          opacity=".55"
        />
        <circle r="280" strokeWidth="3" strokeDasharray="94 5 20 8 4 309" />
        <circle
          r="266"
          stroke="#ff5d4c"
          strokeWidth="2"
          strokeDasharray="44 792"
        />
        {repeat(12, (i) => (
          <>
            <path d="M0 -300V-288" />
            <circle cy="-259" r={i % 3 ? 2 : 4} fill="#9efaff" />
          </>
        ))}
      </g>
      <g className="reverse-spin">
        <circle
          r="248"
          strokeDasharray="2 8.82"
          strokeWidth="12"
          opacity=".45"
        />
        <circle
          r="238"
          strokeWidth="4"
          strokeDasharray="143 6 13 4 6 202"
          opacity=".75"
        />
        {repeat(6, () => (
          <path d="M-8 -228H8L0 -219Z" fill="#f8c47b" stroke="none" />
        ))}
      </g>
      <circle r="209" stroke="url(#steel)" strokeWidth="12" fill="#040b13" />
      <circle r="205" stroke="#c6efff" opacity=".6" />
      <circle r="183" stroke="url(#steel)" strokeWidth="34" />
      <circle r="162" stroke="#41eaff" strokeWidth="3" filter="url(#bloom)" />
      {repeat(12, () => (
        <>
          <use href="#blade" />
          <path d="M-30 -193Q0 -197 30 -193" stroke="#ffa16c" opacity=".65" />
          <path d="M-28 -185H28L19 -176H-19Z" fill="#170f10" stroke="#681b17" />
          <circle cy="-181" r="2" fill="#ffb461" stroke="none" />
        </>
      ))}
      <g filter="url(#bloom)">
        {repeat(12, () => (
          <use href="#coil" />
        ))}
      </g>
      {repeat(12, () => (
        <g transform="rotate(15)">
          <path
            d="M-12 -165 L-6 -174H6L12 -165L8 -110L-8 -110Z"
            fill="url(#steel)"
            stroke="#91b5c3"
          />
          <path d="M-5 -160H5V-122H-5Z" fill="#090f16" stroke="#293b41" />
          <path
            d="M0 -157V-137"
            stroke="#ffba65"
            strokeWidth="3"
            strokeDasharray="2 2"
          />
        </g>
      ))}
      <circle r="104" stroke="url(#steel)" strokeWidth="16" fill="#001c2a" />
      <circle
        r="105"
        strokeDasharray="2 3.5"
        strokeWidth="6"
        stroke="#c3f7ff"
      />
      <circle r="94" strokeWidth="3" filter="url(#bloom)" />
      <g className="spin">
        <circle r="86" strokeDasharray="41 4" strokeWidth="5" />
        <circle r="78" strokeDasharray="1 4" strokeWidth="4" />
      </g>
      <circle
        r="68"
        fill="url(#plasma)"
        stroke="white"
        strokeWidth="3"
        filter="url(#bloom)"
      />
      <circle r="57" stroke="white" strokeWidth="2" />
      <path
        d="M-46 -25H46L0 48Z"
        stroke="#037ca7"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path
        d="M-46 -25H46L0 48Z"
        stroke="#fff"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
});
