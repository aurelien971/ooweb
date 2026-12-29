import { Glyph } from "./app-window";
import { Icon } from "./icon";

// Putting the task on a schedule, screen by screen as the app does it: when, how often, a look at the day, and set.
const HOURS = ["12 AM", "6 AM", "Noon", "6 PM", "12 AM"];
const Day = ({ name, set }: { name: string; set: boolean }) => (
  <div className="c-day">
    <p className={set ? "set" : undefined}><small>9:00 AM</small>{name}</p>
    <i /><b />
    <div>{HOURS.map((h, i) => <span key={i}>{h}</span>)}</div>
  </div>
);

export function Schedule({ cut, ms, name, press }: { cut: string; ms: number; name: string; press: boolean }) {
  const go = press ? "c-go press" : "c-go";
  const cards = (on: boolean) => (
    <div className="c-cards">
      <p className={on ? "on" : undefined} data-cur={cut === "when" ? "auto" : undefined}><b>Automatically</b><small>Again and again, on a rhythm you choose</small></p>
      <p><b>Just once</b><small>On one day, then not again</small></p>
    </div>
  );
  if (cut === "when") return <div className="c-in c-mid"><p className="m-say">When should {name} run?</p>{cards(ms > 1500)}</div>;
  if (cut === "often") return (
    <div className="c-in">
      <p className="d-back"><Glyph name="left" />Back</p>
      <p className="m-say">When should {name} run?</p>
      {cards(true)}
      <p className="c-h">How often</p>
      <p className="c-chips"><span className="on">Every day</span><span>Monday to Friday</span><span>Some days</span><span>Your own</span></p>
      <p className="c-h">At what time</p>
      <p className="c-field">9:00 AM<Glyph name="clock" /></p>
      <p className="c-h c-each">Each time it runs</p>
      <p className="c-each"><span className="c-field">50</span>applied, then it stops</p>
      <p className={go} data-cur="next">Next</p>
    </div>
  );
  const set = cut === "runs";
  return (
    <div className="c-in">
      {!set && <p className="d-back"><Glyph name="left" />Back</p>}
      <p className="m-say">{set ? "Schedule" : `${name} will run every day at 9:00 AM.`}</p>
      <p className="c-sub">{set ? "Every day" : "Each run stops at 50 applied."}</p>
      <Day name={name} set={set} />
      {set ? <p className="c-done"><span className="ok-dot"><Icon id="i-check" /></span>{name} now runs by itself, every day.</p> : <p className={go} data-cur="set">Set schedule</p>}
    </div>
  );
}
