import { JOBS } from "../mac-jobs";
import { Glyph, Watch } from "./app-window";
import { Icon } from "./icon";

// The subtask that keeps the table fresh, screen by screen as the app does it: what it should do is said in one line,
// the app settles when it runs from the words ("every morning"), and the next morning it reads the new mail. The screens
// are askBox, the task's own page and liveCard in src/renderer/app.js.
export const SUB = "Find interviews";
const SAY = "Check my email every morning. Any interviews? Update the table.";
export const ASK = { from: 700, typed: 2900, press: 3500 }; // the moments of the first screen
const part = (n: number, from: number, to: number) => Math.min(1, Math.max(0, (n - from) / (to - from)));

export function AskSub({ ms, name, press }: { ms: number; name: string; press: boolean }) {
  return (
    <div className="m-in d-new">
      <Watch />
      <p className="r-chip"><i>↳</i>Subtask of <b>{name}</b><Glyph name="x" /></p>
      <p className="m-say">What should it do with {name}?</p>
      <p className="d-type">
        <span data-cur={ms < ASK.typed ? "line" : undefined}>{ms < ASK.from ? <em>Describe it in your own words</em> : <>{SAY.slice(0, Math.round(part(ms, ASK.from, ASK.typed) * SAY.length))}<i className="f-ins"></i></>}</span>
        {ms < ASK.from ? <Glyph name="mic" /> : <b className={press ? "press" : undefined} data-cur={ms >= ASK.typed ? "send" : undefined}><Icon id="i-arrow-up" /></b>}
      </p>
    </div>
  );
}

export const SubSet = ({ name }: { name: string }) => (
  <div className="d-answer">
    <div className="d-tools"><Glyph name="home" /><Glyph name="clock" /><Glyph name="bell" /><Glyph name="gear" /><Glyph name="plus" /><b><Icon id="i-play" />Run</b></div>
    <div className="o-stop">
      <p className="o-name">{SUB}</p>
      <p className="o-says">Each run reads your new mail and updates {name}. It runs <span className="o-tok">every day at 8:00 AM</span>.</p>
    </div>
  </div>
);

// Seven answers on Wednesday morning, the same as the graph counts for that day: two interviews, three replies, two no
const MAIL: [co: string, subject: string][] = [
  ["Northwind", "Interview on Monday at 10?"],
  ["Larkspur", "Thanks, one quick question"],
  ["Cobalt Pay", "We would love to meet you"],
  ["Verdant", "An update on your application"],
  ["Tessellate", "Got your CV, thank you"],
  ["Hollin", "Sorry, not this time"],
  ["Oakline", "Could you tell us more?"],
];
const READ = { from: 900, each: 380 };
export const MAIL_MS = READ.from + READ.each * MAIL.length + 1200;
export function Mail({ ms, name }: { ms: number; name: string }) {
  const at = Math.floor((ms - READ.from) / READ.each); // the one being read
  const read = Math.max(0, Math.min(MAIL.length, at));
  return (
    <div className="r-live">
      <p className="r-head"><Watch fast /><b>{ms < READ.from ? "Looking through your inbox in Mail" : read < MAIL.length ? `Reading ${MAIL.length} messages in Mail` : `Updating ${name}`}</b></p>
      <div className="r-box">
        <p>Your inbox · 23 new · {MAIL.length} that fit{read > 0 && ` · ${read} read`}</p>
        {MAIL.map(([co, subject], i) => (
          <p key={co} className={i < read ? "read" : i === at ? "now" : undefined}>
            <span>{i < read ? <Icon id="i-check" /> : i === at ? <i /> : null}</span>
            <i style={{ background: JOBS.find((j) => j.co === co)?.colour }}>{co.slice(0, 1)}</i>
            <b>{co}</b>
            <span>{subject}</span>
            <small>Wed</small>
          </p>
        ))}
      </div>
    </div>
  );
}
