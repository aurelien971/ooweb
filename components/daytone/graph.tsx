// The two graphs in the film. The first is what the app draws when it is asked for a graph: the same axes, columns,
// gaps, corners and colours as src/box/charts.js in the app. The second is that graph after "Make it cleaner".
// Both are worked out from numbers between 0 and 1, so the film can be at any moment of them.

const DAYS = ["Tue", "Wed", "Thu", "Fri"];
// where the fifty stand at the end of each day; every day adds up to fifty
export const STAGES: [name: string, colour: string, days: number[]][] = [
  ["Applied", "#2468dc", [48, 43, 38, 35]],
  ["Reply", "#ec5534", [1, 3, 5, 6]],
  ["Interview", "#a3308c", [0, 2, 4, 5]],
  ["No", "#f0a810", [1, 2, 3, 4]],
];
const ANSWERED = DAYS.map((_, d) => STAGES.slice(1).reduce((a, s) => a + s[2][d], 0)); // 2, 7, 12, 15

const n2 = (x: number) => Math.round(x * 100) / 100;
const part = (n: number, from: number, to: number) => Math.min(1, Math.max(0, (n - from) / (to - from)));
const out = (n: number) => 1 - Math.pow(1 - n, 3);

// grow: the columns come up. away: they go back down and everything round them goes with them.
export function Columns({ w, h, grow, away }: { w: number; h: number; grow: number; away: number }) {
  const left = 26;
  const band = (w - left - 4) / DAYS.length;
  const y = (v: number) => 8 + (h - 34) * (1 - v / 50);
  const bw = Math.min(24, (band * 0.72) / 4 - 2);
  const gone = 1 - part(away, 0, 0.6);
  return (
    <div className="g-busy" style={{ opacity: gone }}>
      <p className="g-title">Applications by day</p>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {[0, 10, 20, 30, 40, 50].map((v) => (
          <g key={v}><line x1={left} x2={w} y1={n2(y(v))} y2={n2(y(v))} className={v ? undefined : "zero"} /><text x={left - 8} y={n2(y(v)) + 4} textAnchor="end">{v}</text></g>
        ))}
        {DAYS.map((day, d) => {
          const mid = left + band * (d + 0.5);
          return (
            <g key={day}>
              {STAGES.map(([name, colour, days], s) => {
                const up = out(part(grow, (d * 4 + s) * 0.025, (d * 4 + s) * 0.025 + 0.6)) * (1 - out(part(away, 0, 0.7)));
                const tall = (y(0) - y(days[d])) * up;
                if (tall < 0.5) return null;
                const x = mid - (4 * (bw + 2) - 2) / 2 + s * (bw + 2);
                const r = Math.min(4, tall / 2);
                return <path key={name} fill={colour} d={`M${n2(x)} ${n2(y(0))}v${n2(r - tall)}q0 ${n2(-r)} ${n2(r)} ${n2(-r)}h${n2(bw - 2 * r)}q${n2(r)} 0 ${n2(r)} ${n2(r)}V${n2(y(0))}Z`} />;
              })}
              <text x={n2(mid)} y={h - 6} textAnchor="middle">{day}</text>
            </g>
          );
        })}
      </svg>
      <p className="g-legend">{STAGES.map(([name, colour]) => <span key={name}><i style={{ background: colour }} />{name}</span>)}</p>
    </div>
  );
}

// One figure, one line, three counts. p: the line is drawn from left to right and the figure counts up with it.
// stage: only that one, once there is a tab for each. few: the three counts go, as the tabs say the same.
export function Clean({ w, h, p, stage, few = 0 }: { w: number; h: number; p: number; stage?: number; few?: number }) {
  if (p <= 0) return null;
  const [days, colour, says] = stage === undefined ? [ANSWERED, "#2468dc", "of 50 have answered"] : [STAGES[stage][2], STAGES[stage][1], "interviews so far"];
  const top = days[3] * 1.07;
  const pad = 14; // room for the dot at the end; the line starts at the edge
  const pts = days.map((v, i) => [2 + ((w - 2 - pad) * i) / 3, pad + (h - 40 - pad) * (1 - v / top)]);
  // a smooth line that never overshoots its points
  const slope = pts.slice(1).map((b, i) => (b[1] - pts[i][1]) / (b[0] - pts[i][0]));
  const lean = pts.map((_, i) => (i === 0 ? slope[0] : i === 3 ? slope[2] : (slope[i - 1] + slope[i]) / 2));
  const third = (w - 2 - pad) / 9;
  const line = pts.map((b, i) => (i ? `C${n2(pts[i - 1][0] + third)} ${n2(pts[i - 1][1] + third * lean[i - 1])} ${n2(b[0] - third)} ${n2(b[1] - third * lean[i])} ${n2(b[0])} ${n2(b[1])}` : `M${n2(b[0])} ${n2(b[1])}`)).join("");
  const draw = out(part(p, 0.1, 0.85));
  const foot = h - 28;
  const end = pts[3];
  const show = part(p, 0.6, 1);
  return (
    <div className="g-clean">
      <p className="g-big" style={{ opacity: part(p, 0, 0.25) }}><b style={stage === undefined ? undefined : { minWidth: 0 }}>{Math.round(days[3] * draw)}</b>{says}</p>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id="g-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor={colour} stopOpacity="0.2" /><stop offset="1" stopColor={colour} stopOpacity="0" /></linearGradient>
          <clipPath id="g-clip"><rect width={n2((w - pad + 2) * draw)} height={h} /></clipPath>
        </defs>
        <g clipPath={draw < 1 ? "url(#g-clip)" : undefined}>
          <path d={`${line}V${foot}H2Z`} fill="url(#g-fill)" />
          <path d={line} className="g-line" style={{ stroke: colour }} />
        </g>
        <g style={{ opacity: show }}><circle cx={n2(end[0])} cy={n2(end[1])} r="11" fill={colour} opacity="0.16" /><circle cx={n2(end[0])} cy={n2(end[1])} r="5" fill={colour} stroke="#fff" strokeWidth="2" /></g>
        {DAYS.map((day, i) => <text key={day} x={n2(i === 0 ? 0 : i === 3 ? w : pts[i][0])} y={h - 6} textAnchor={i === 0 ? "start" : i === 3 ? "end" : "middle"}>{day}</text>)}
      </svg>
      <p className="g-counts" style={{ opacity: show * (1 - few) }}>{[STAGES[2], STAGES[1], STAGES[3]].map(([name, colour, days]) => <span key={name}><i style={{ background: colour }} /><b>{days[3]}</b>{name === "Interview" ? "interviews" : name === "Reply" ? "replies" : "said no"}</span>)}</p>
    </div>
  );
}
