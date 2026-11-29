// Hero background from Jaff Media v3: an editing timeline drawn in code behind the whole hero —
// seven tracks of blocks at fixed (not random) lengths, ruler ticks along the top. Top (under the navbar) and bottom edges fade out.

const tracks = [
  [180, 260, 120, 340, 200, 160, 300, 220, 140, 280, 200],
  [320, 140, 240, 180, 360, 120, 200, 260, 300, 160, 240],
  [120, 300, 200, 160, 240, 340, 140, 220, 180, 260, 300],
  [260, 180, 340, 120, 200, 280, 160, 300, 240, 140, 220],
  [200, 240, 160, 300, 140, 220, 360, 180, 260, 200, 160],
  [300, 120, 220, 260, 180, 320, 140, 240, 200, 280, 180],
  [160, 280, 200, 140, 320, 180, 260, 120, 300, 220, 240],
  [240, 160, 300, 200, 140, 260, 180, 340, 120, 220, 280],
];

const width = 2400;
const height = 860;
const trackHeight = 64;
const gap = 18;
const top = 104;

export function HeroBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_80%,transparent)]"
    >
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" className="size-full">
        {/* Ruler */}
        {Array.from({ length: width / 20 + 1 }, (_, i) => (
          <line
            key={i}
            x1={i * 20}
            x2={i * 20}
            y1={60}
            y2={i % 5 === 0 ? 84 : 74}
            stroke="var(--ink)"
            strokeOpacity={i % 5 === 0 ? 0.18 : 0.09}
            strokeWidth={2}
          />
        ))}

        {/* Blocks */}
        {tracks.map((clips, row) => {
          let x = row % 2 === 0 ? -60 : -140;
          return clips.map((length, i) => {
            const rect = (
              <rect
                key={`${row}-${i}`}
                x={x}
                y={top + row * (trackHeight + gap)}
                width={length - 10}
                height={trackHeight}
                rx={10}
                fill="var(--ink)"
                fillOpacity={(row + i) % 4 === 0 ? 0.08 : 0.04}
                stroke="var(--ink)"
                strokeOpacity={0.07}
              />
            );
            x += length;
            return rect;
          });
        })}

      </svg>
    </div>
  );
}
