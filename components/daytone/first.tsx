import type { Job } from "../mac-jobs";
import { Glyph } from "./app-window";
import { Icon } from "./icon";

// Between the questions and the schedule, as the app does it: it offers to do one while you watch, stops before sending
// for a yes, and then the task's own sentence says how many each run does before it stops.
export const Ready = ({ press }: { press: boolean }) => (
  <div className="m-in">
    <p className="m-say">Ready for a first run</p>
    <p className="o-lede">Daytone does one, right here, so you can watch every step. It stops before it sends and waits for you.</p>
    <p className={press ? "o-big press" : "o-big"} data-cur="watch"><Icon id="i-play" />Try one item while you watch</p>
    <p className="o-quiet"><span>The plan</span><span>Not what you meant?</span></p>
  </div>
);

export function Check({ j, press }: { j: Job; press: boolean }) {
  return (
    <div className="o-ask">
      <b>Stopped before sending</b>
      <p>Your application to {j.co} is ready.</p>
      <dl>
        <div><dt>Job</dt><dd>{j.role}</dd></div>
        <div><dt>CV</dt><dd>CV for {j.co}.pdf</dd></div>
        <div><dt>Name</dt><dd>John Doe</dd></div>
      </dl>
      <p className={press ? "o-big press" : "o-big"} data-cur="yes-send">Approve and send</p>
      <p className="o-two"><span>Fix something</span><span>Skip this one</span></p>
    </div>
  );
}

// The moments of the stop: the number is pressed, fifty is chosen, Done, then off to the clock at the top
export const STOP = { open: 1300, chosen: 2500, done: 3500, clock: 4500 };
const COUNTS = [1, 5, 10, 20, 50];
export function Stop({ ms, name }: { ms: number; name: string }) {
  const n = ms > STOP.chosen ? 50 : 10;
  const open = ms > STOP.open && ms < STOP.done;
  return (
    <div className="d-answer">
      <div className="d-tools"><Glyph name="home" /><span data-cur={ms >= STOP.done ? "clock" : undefined}><Glyph name="clock" /></span><Glyph name="bell" /><Glyph name="gear" /><Glyph name="plus" /><b><Icon id="i-play" />Run</b></div>
      <div className="o-stop">
        <p className="o-name">{name}</p>
        <p className="o-says">
          Each run finds jobs that fit and applies with a CV made for each one, and stops at <span className={open ? "o-tok open" : "o-tok"} data-cur={ms <= STOP.open ? "count" : undefined}>{n} applications sent</span>. It runs <span className="o-tok">when you start it</span>.
        </p>
        {open && (
          <div className="o-pick">
            <p>How many each run?</p>
            <p>{COUNTS.map((c) => <span key={c} className={c === n ? "on" : undefined} data-cur={c === 50 && ms <= STOP.chosen ? "fifty" : undefined}>{c}</span>)}</p>
            <p className="o-done" data-cur={ms > STOP.chosen ? "done" : undefined}>Done</p>
          </div>
        )}
      </div>
    </div>
  );
}
