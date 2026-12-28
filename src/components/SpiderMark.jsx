/**
 * Minimal geometric Spider emblem inspired by classic suit iconography.
 * Clean, balanced vector mark suitable for a professional engineering portfolio.
 */
export function SpiderMark({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* Head & Abdomen */}
      <ellipse cx="16" cy="11.5" rx="2.3" ry="2.6" />
      <path d="M16 14.2c-2.1 0-3.4 2.2-3.4 4.8 0 2.7 1.4 5.2 3.4 6.2 2-1 3.4-3.5 3.4-6.2 0-2.6-1.3-4.8-3.4-4.8Z" />
      {/* Upper legs */}
      <path
        d="M14.2 12.2 10.6 9.1 8.5 4.2M17.8 12.2l3.6-3.1 2.1-4.9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Upper-mid legs */}
      <path
        d="M13.6 14.2 8.2 12.2 4.8 7.5M18.4 14.2l5.4-2 3.4-4.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lower-mid legs */}
      <path
        d="M13.2 16.5 7.4 18.2 4.5 23.6M18.8 16.5l5.8 1.7 2.9 5.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lower legs */}
      <path
        d="M13.7 19.4 9.9 22.8 8.3 28.4M18.3 19.4l3.8 3.4 1.6 5.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Architectural corner spider-web watermark (subtle geometric SVG).
 * Originates at the top-right corner of the hero for crisp depth without clutter.
 */
export function CornerWeb({ className = '' }) {
  const spokes = [
    [400, 0, 0, 0],
    [400, 0, 26, 132],
    [400, 0, 92, 245],
    [400, 0, 190, 332],
    [400, 0, 298, 384],
    [400, 0, 400, 400],
  ];

  // Curved web rings anchored around (400, 0)
  const rings = [70, 130, 195, 265, 335];

  const getPoint = (radius, angleDeg) => {
    const rad = (angleDeg * Math.PI) / 180;
    return [400 - radius * Math.cos(rad), radius * Math.sin(rad)];
  };

  const angles = [0, 19, 38, 56, 73, 90];

  const buildRingPath = (r) => {
    const pts = angles.map((a) => getPoint(r, a));
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      // Pull control point slightly inward toward (400, 0) for authentic scalloped curve
      const midAngle = (angles[i] + angles[i + 1]) / 2;
      const [cx, cy] = getPoint(r * 0.88, midAngle);
      d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }
    return d;
  };

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.05">
        {spokes.map(([x1, y1, x2, y2], i) => (
          <line key={`spoke-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
        {rings.map((r) => (
          <path key={`ring-${r}`} d={buildRingPath(r)} />
        ))}
      </g>
    </svg>
  );
}
