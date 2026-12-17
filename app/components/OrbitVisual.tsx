function pointOnEllipse(cx: number, cy: number, rx: number, ry: number, angleDeg: number, rotationDeg: number) {
  const t = (angleDeg * Math.PI) / 180;
  const r = (rotationDeg * Math.PI) / 180;
  const ex = rx * Math.cos(t);
  const ey = ry * Math.sin(t);
  return {
    x: cx + ex * Math.cos(r) - ey * Math.sin(r),
    y: cy + ex * Math.sin(r) + ey * Math.cos(r),
  };
}

const plexusPoints = [
  { x: 40, y: 60 }, { x: 90, y: 30 }, { x: 130, y: 90 }, { x: 60, y: 130 },
  { x: 400, y: 50 }, { x: 440, y: 110 }, { x: 390, y: 150 }, { x: 450, y: 220 },
  { x: 30, y: 340 }, { x: 80, y: 400 }, { x: 40, y: 440 },
  { x: 420, y: 380 }, { x: 460, y: 430 }, { x: 400, y: 450 },
  { x: 240, y: 20 }, { x: 240, y: 460 },
];

const plexusLines = [
  [0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [8, 9], [9, 10], [11, 12], [12, 13],
];

export default function OrbitVisual() {
  const cx = 240;
  const cy = 240;
  const rings = [
    { rx: 190, ry: 76, rotation: 8, className: "orbit-ring-1" },
    { rx: 190, ry: 76, rotation: 68, className: "orbit-ring-2" },
    { rx: 190, ry: 76, rotation: 128, className: "orbit-ring-3" },
  ];

  return (
    <svg viewBox="0 0 480 480" width="100%" height="100%" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="orbitCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="35%" stopColor="#C084FC" />
          <stop offset="75%" stopColor="#7C3AED" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="orbitStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
        <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* background plexus */}
      <g opacity="0.35">
        {plexusLines.map(([a, b], i) => (
          <line
            key={i}
            x1={plexusPoints[a].x}
            y1={plexusPoints[a].y}
            x2={plexusPoints[b].x}
            y2={plexusPoints[b].y}
            stroke="#7C3AED"
            strokeWidth="1"
          />
        ))}
        {plexusPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={i % 3 === 0 ? 2.6 : 1.6} fill="#C084FC" />
        ))}
      </g>

      {/* orbit rings with electron nodes */}
      {rings.map((ring, i) => {
        const n1 = pointOnEllipse(cx, cy, ring.rx, ring.ry, 30, ring.rotation);
        const n2 = pointOnEllipse(cx, cy, ring.rx, ring.ry, 205, ring.rotation);
        return (
          <g key={i} className={`orbit-ring ${ring.className}`}>
            <ellipse
              cx={cx}
              cy={cy}
              rx={ring.rx}
              ry={ring.ry}
              transform={`rotate(${ring.rotation} ${cx} ${cy})`}
              stroke="url(#orbitStroke)"
              strokeWidth="1.3"
              fill="none"
              opacity="0.55"
            />
            <circle cx={n1.x} cy={n1.y} r="4.2" fill="#F5F3FF" filter="url(#softGlow)" />
            <circle cx={n2.x} cy={n2.y} r="3" fill="#C084FC" filter="url(#softGlow)" />
          </g>
        );
      })}

      {/* core */}
      <g className="orbit-core">
        <circle cx={cx} cy={cy} r="58" fill="url(#orbitCore)" />
        <circle cx={cx} cy={cy} r="14" fill="#F5F3FF" filter="url(#softGlow)" />
      </g>
    </svg>
  );
}
