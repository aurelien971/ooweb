import "./thumb.css";

// The picture of each blog post: one small, quiet thing from the app, on the day's light. Drawn, so it is sharp at any size
// and follows light and dark. A new post needs a new one here.
const TICKS = Array.from({ length: 60 }, (_, i) => i);
const app = (name: string, x: number, y: number) => <image key={name} href={`/assets/apps/${name}.png`} x={x} y={y} width={54} height={54} />;

const DRAWN: Record<string, { from: number; to: number; art: React.ReactNode }> = {
  // your apps, and the one that goes round them
  "ai-agents-explained": { from: 9, to: 10, art: (
    <>
      <path className="t-line" d="M118 92C170 92 178 150 240 150M118 208C170 208 178 150 240 150M362 92C310 92 302 150 240 150M362 208C310 208 302 150 240 150" />
      {app("mail", 78, 65)}{app("notes", 78, 181)}{app("whatsapp", 348, 65)}{app("finder", 348, 181)}
      <circle className="t-card" cx="240" cy="150" r="47" />
      <image href="/daytone/ring.svg" x="208" y="118" width="64" height="64" className="t-ring" /><path className="t-hand" d="M240 150 258 160" />
    </>
  ) },
  // three jobs, one picked
  "which-task-first": { from: 1, to: 2, art: (
    <>
      <g opacity="0.5"><rect className="t-card" x="130" y="52" width="220" height="48" rx="12" /><text x="154" y="82">The tax return</text></g>
      <rect className="t-card" x="106" y="120" width="268" height="60" rx="14" /><text x="134" y="156" fontSize="18">The Monday plan</text>
      <circle cx="344" cy="150" r="12" fill="var(--day-2)" /><path className="t-tick" d="m338.500 150.500 4 4 7.500-8.500" />
      <g opacity="0.5"><rect className="t-card" x="130" y="200" width="220" height="48" rx="12" /><text x="154" y="230">The yearly clear-out</text></g>
    </>
  ) },
  // it stops and asks
  "if-it-gets-it-wrong": { from: 10, to: 9, art: (
    <>
      <rect className="t-card" x="120" y="58" width="240" height="184" rx="18" />
      <text x="240" y="106" textAnchor="middle" fontSize="20">Send this email?</text>
      <path className="t-line" d="M160 132h160M160 150h112" />
      <rect className="t-ink" x="146" y="182" width="90" height="36" rx="18" /><text className="t-paper" x="191" y="205" textAnchor="middle" fontSize="14">Send</text>
      <text x="290" y="205" textAnchor="middle" fontSize="14">Change it</text>
    </>
  ) },
  // the part of the clock you get back
  "time-really-saved": { from: 3, to: 1, art: (
    <>
      {TICKS.map((i) => <line key={i} x1="240" y1="42" x2="240" y2={i % 5 ? 52 : 56} transform={`rotate(${i * 6} 240 150)`} className={i < 34 ? "t-lit" : "t-off"} />)}
      <text x="240" y="162" textAnchor="middle" className="t-big">34</text><text x="240" y="190" textAnchor="middle" fontSize="15">hours</text>
    </>
  ) },
};

export function Thumb({ of }: { of: string }) {
  const one = DRAWN[of];
  if (!one) return null;
  return (
    <svg className="thumb" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ "--from": `var(--day-${one.from})`, "--to": `var(--day-${one.to})` } as React.CSSProperties}>{one.art}</svg>
  );
}
