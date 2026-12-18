// Animated "Sources -> ETL/ELT -> Platform -> Insights" graphic used in the home hero.
// Animation is pure CSS (see globals.css) and stops for visitors who prefer reduced motion.

const dataDots = [[44, 70], [30, 150], [70, 210], [28, 270], [76, 330], [36, 392]];
const dataLines = [
  [44, 70, 170, 140], [30, 150, 170, 140], [70, 210, 170, 230], [28, 270, 170, 230],
  [76, 330, 170, 320], [36, 392, 170, 320], [30, 150, 170, 230], [70, 210, 170, 320],
];
const spokes = [[330, 200], [330, 260], [304, 215], [356, 215], [304, 245], [356, 245]];
const packets = [
  [44, 70, 126, 70, 0], [28, 270, 142, -40, 0.7], [36, 392, 134, -72, 1.4],
  [170, 140, 112, 70, 0.9], [170, 230, 102, 0, 1.6], [170, 320, 112, -70, 2.3], [390, 230, 58, 0, 1.9],
];

export default function HeroDiagram() {
  return (
    <svg viewBox="0 0 520 460" width="100%" role="img" aria-label="Data flows from sources through ETL and ELT pipelines into a data platform and on to insights">
      <g className="flow" stroke="#2f7d68" strokeWidth="1.2" opacity="0.7">
        {dataLines.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      <g className="flow2" stroke="#10b981" strokeWidth="2.5">
        <line x1="170" y1="140" x2="282" y2="210" />
        <line x1="170" y1="230" x2="272" y2="230" />
        <line x1="170" y1="320" x2="282" y2="250" />
        <line x1="170" y1="140" x2="170" y2="320" opacity="0.5" />
      </g>
      <line className="flow2" x1="390" y1="230" x2="448" y2="230" stroke="#10b981" strokeWidth="4" />
      <path d="M440 218 L456 230 L440 242" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g className="twinkle" fill="#3f8f78">
        {dataDots.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i % 2 ? 6 : 5} />
        ))}
      </g>
      <g fill="#10b981">
        <circle cx="170" cy="140" r="11" />
        <circle cx="170" cy="230" r="11" />
        <circle cx="170" cy="320" r="11" />
      </g>
      <polygon points="390,230 360,282 300,282 270,230 300,178 360,178" fill="#065f46" stroke="#10b981" strokeWidth="3" strokeLinejoin="round" />
      <g className="spin">
        <g stroke="#fbbf24" strokeWidth="2.5">
          {spokes.map(([x, y], i) => (
            <line key={i} x1="330" y1="230" x2={x} y2={y} />
          ))}
        </g>
        <g fill="#34d399">
          {spokes.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="6" />
          ))}
        </g>
      </g>
      <circle className="hub" cx="330" cy="230" r="12" fill="#fbbf24" />
      <circle className="ripple" cx="480" cy="230" r="22" fill="none" stroke="#10b981" strokeWidth="3" />
      <circle cx="480" cy="230" r="22" fill="none" stroke="#10b981" strokeWidth="3" />
      <circle cx="480" cy="230" r="9" fill="#10b981" />
      <g aria-hidden="true">
        {packets.map(([cx, cy, dx, dy, delay], i) => (
          <circle
            key={i}
            className="packet"
            cx={cx}
            cy={cy}
            r={i < 3 ? 5 : 6}
            fill="#fbbf24"
            style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, animationDelay: `${delay}s` }}
          />
        ))}
      </g>
      <g fontFamily="Montserrat, sans-serif" fontSize="13" fontWeight="700" letterSpacing="2.5" fill="#475569" textAnchor="middle">
        <text x="50" y="446">SOURCES</text>
        <text x="170" y="446">ETL / ELT</text>
        <text x="330" y="446">PLATFORM</text>
        <text x="478" y="446">INSIGHTS</text>
      </g>
    </svg>
  );
}
