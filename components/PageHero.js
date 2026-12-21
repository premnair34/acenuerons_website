// Header band for inner pages. The title wipes in, the intro blurs in, and a
// network of nodes drifts slowly on the right (decorative only).
const nodes = [
  [380, 70, 'drift-a'], [470, 140, 'drift-b'], [300, 170, 'drift-c'], [420, 250, 'drift-a'],
  [520, 60, 'drift-c'], [250, 80, 'drift-b'], [540, 230, 'drift-b'], [330, 290, 'drift-c'],
];
const links = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [0, 5], [3, 6], [2, 7], [3, 7], [4, 6]];

function NetworkArt() {
  return (
    <svg viewBox="0 0 600 340" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <g stroke="#0b7b57" strokeWidth="1.5" opacity="0.45" className="signal">
        {links.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      {nodes.map(([cx, cy, cls], i) => (
        <g key={i} className={cls}>
          <circle cx={cx} cy={cy} r={i === 3 ? 12 : 7} fill={i === 3 ? '#1dbe86' : i % 2 ? '#0b7b57' : '#142738'} className={i === 3 || i === 0 ? 'node-pulse' : undefined} opacity={i === 3 ? 1 : 0.8} />
        </g>
      ))}
    </svg>
  );
}

export default function PageHero({ eyebrow, title, lead, children, art }) {
  return (
    <section className={`page-hero${art ? ' page-hero-with-art' : ''}`}>
      {art ? null : (
        <div className="page-hero-art">
          <NetworkArt />
        </div>
      )}
      <div className={`container${art ? ' page-hero-split' : ''}`}>
        <div>
          <p className="eyebrow eyebrow-bar">{eyebrow}</p>
          <h1 className="h1" style={{ maxWidth: 820 }}>{title}</h1>
          {lead ? <p className="lead">{lead}</p> : null}
          {children}
        </div>
        {art ? <div className="page-hero-figure">{art}</div> : null}
      </div>
    </section>
  );
}
