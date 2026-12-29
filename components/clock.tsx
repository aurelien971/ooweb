import "./clock.css";

// The logo's stopwatch, drawn fine. With nothing said it runs: the hand goes round and lights each tick as it passes, while
// something is on its way. Given `done` (0 to 1) it stands still and shows how far along someone is.
// The colours are the wordmark's, from midday at the top; the Daytone pages have darker ones for their light look.
const DAY = ["#FFC83D", "#FFAE3A", "#FF8F3E", "#FF7048", "#FF5277", "#CF58B8", "#7F66E0", "#5C78F0", "#4F96FA", "#6FB6FA", "#B9A6F2", "#FFA3B2"];
const colour = (hour: number) => `var(--day-${(hour % 12) + 1}, ${DAY[hour % 12]})`;
const TICKS = Array.from({ length: 36 }, (_, i) => i);

export function Clock({ done, size = 88 }: { done?: number; size?: number }) {
  const lit = done === undefined ? 0 : Math.round(done * 36);
  return (
    <svg
      className={done === undefined ? "clock runs" : "clock is-set"}
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      style={done === undefined ? undefined : ({ "--turn": `${done * 360}deg` } as React.CSSProperties)}
    >
      {TICKS.map((i) => {
        const hour = Math.floor(i / 3);
        const main = i % 3 === 0;
        return (
          <line
            key={i}
            className={`${main ? "main" : ""} ${i < lit ? "past" : ""}`}
            y1={main ? -48 : -47}
            y2={main ? -39 : -42}
            transform={`rotate(${i * 10})`}
            style={{ "--at": i, "--late": i % 9, stroke: `color-mix(in oklab, ${colour(hour)}, ${colour(hour + 1)} ${Math.round((i % 3) * 33.3)}%)` } as React.CSSProperties}
          />
        );
      })}
      <line className="hand" y1="6" y2="-33" />
    </svg>
  );
}

// One calm screen while something is on its way
export function Waiting({ children }: { children: string }) {
  return (
    <div className="waiting">
      <Clock />
      <h1 className="shimmer" role="status">{children}</h1>
    </div>
  );
}
