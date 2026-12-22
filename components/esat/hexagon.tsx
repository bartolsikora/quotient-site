// Results hexagon. Plain SVG, rendered on the server, so no client JavaScript is needed.
// Each axis is a topic. A value of 1 sits on the outer ring, 0 at the centre.

export type HexAxis = { label: string; value: number };

const W = 600;
const H = 400;
const CX = W / 2;
const CY = H / 2;
const R = 120;

function point(i: number, n: number, value: number): [number, number] {
  const angle = (-Math.PI / 2) + (i * 2 * Math.PI) / n;
  const r = R * Math.max(0, Math.min(1, value));
  return [CX + r * Math.cos(angle), CY + r * Math.sin(angle)];
}

function polygon(values: number[]): string {
  return values
    .map((v, i) => point(i, values.length, v).map((n) => n.toFixed(1)).join(","))
    .join(" ");
}

export function Hexagon({
  axes,
  average,
  averageLabel,
}: {
  axes: HexAxis[];
  average?: number[];
  averageLabel?: string;
}) {
  const n = axes.length;
  const rings = [0.25, 0.5, 0.75, 1];

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Results by topic: ${axes
          .map((a) => `${a.label} ${Math.round(a.value * 100)} percent`)
          .join(", ")}`}
        className="mx-auto h-auto w-full max-w-[640px]"
      >
        {rings.map((ring) => (
          <polygon
            key={ring}
            points={polygon(Array(n).fill(ring))}
            fill="none"
            style={{ stroke: "var(--exam-rule)" }}
            strokeWidth={1}
          />
        ))}
        {axes.map((_, i) => {
          const [x, y] = point(i, n, 1);
          return (
            <line
              key={i}
              x1={CX}
              y1={CY}
              x2={x}
              y2={y}
              style={{ stroke: "var(--exam-rule)" }}
              strokeWidth={1}
            />
          );
        })}
        {average && (
          <polygon
            points={polygon(average)}
            fill="none"
            style={{ stroke: "var(--exam-muted)" }}
            strokeWidth={1.5}
            strokeDasharray="5 4"
          />
        )}
        <polygon
          points={polygon(axes.map((a) => a.value))}
          fillOpacity={0.15}
          strokeWidth={2}
          style={{ fill: "var(--exam-accent)", stroke: "var(--exam-accent)" }}
        />
        {axes.map((a, i) => {
          const [x, y] = point(i, n, 1.22);
          const anchor = Math.abs(x - CX) < 4 ? "middle" : x > CX ? "start" : "end";
          return (
            <text
              key={a.label}
              x={x}
              y={y}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize={14}
              style={{ fill: "var(--exam-ink)" }}
            >
              {a.label} {Math.round(a.value * 100)}%
            </text>
          );
        })}
      </svg>
      {averageLabel && (
        <figcaption className="mt-2 text-center text-[14px] text-[var(--exam-muted)]">
          {averageLabel}
        </figcaption>
      )}
    </figure>
  );
}
