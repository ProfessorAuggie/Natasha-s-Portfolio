const hours = [
  "XII",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
];

export default function Clock() {
  return (
    <svg
      className="clock"
      viewBox="-250 -250 500 500"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      {[244, 236, 212, 183, 178].map((r) => (
        <circle key={r} r={r} opacity={r === 236 ? 1 : 0.55} />
      ))}
      {Array.from({ length: 120 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 3})`}
          d={
            i % 10 === 0
              ? "M0 -239V-211"
              : i % 2 === 0
                ? "M0 -233V-220"
                : "M0 -233V-228"
          }
          strokeWidth={i % 10 === 0 ? 3 : 1}
        />
      ))}
      {hours.map((hour, i) => (
        <g key={hour} transform={`rotate(${i * 30})`}>
          <text
            y="-191"
            fontFamily="Georgia,serif"
            fontSize="18"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
          >
            {hour}
          </text>
          <path d="M-4 -239L0 -247L4 -239L0 -231Z" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
