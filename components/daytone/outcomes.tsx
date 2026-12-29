import { ThinIcon, type Thin } from "./thin";

// What a month's 2,000 credits come to, any one of them. Measured on the owner's own runs on DeepSeek, December 2026:
// 5.5 credits a job application (702, failed tries included), 0.8 an email read and sorted (95). A flat enquiry and a form
// are taken to cost as much as a job application; a receipt or a web page is taken as 2 credits. Hours are the count times
// the minutes by hand, rounded down. Measure again before changing a number.
const ROWS: { icon: Thin; hue: number; many: string; what: string; hand: number; hours: number; real?: true }[] = [
  { icon: "mail", hue: 9, many: "2,000", what: "emails read and sorted", hand: 1, hours: 33, real: true },
  { icon: "bag", hue: 11, many: "350", what: "job applications", hand: 15, hours: 87, real: true },
  { icon: "home", hue: 2, many: "350", what: "flats asked about", hand: 8, hours: 46 },
  { icon: "receipt", hue: 4, many: "1,000", what: "receipts put in a table", hand: 2, hours: 33 },
  { icon: "eye", hue: 7, many: "1,000", what: "web pages read for facts", hand: 3, hours: 50 },
  { icon: "news", hue: 5, many: "350", what: "forms filled in", hand: 10, hours: 58 },
];

export function Outcomes() {
  return (
    <div className="outcomes">
      <h2>One month of Daytone + AI could be</h2>
      <ul>
        {ROWS.map((r) => (
          <li key={r.what} className="glass" style={{ "--hue": `var(--day-${r.hue})` } as React.CSSProperties}>
            <ThinIcon name={r.icon} />
            <strong>{r.many}</strong>
            <span>{r.what}</span>
            <em>{r.hours} hours by hand, at {r.hand} min each</em>
          </li>
        ))}
      </ul>
      <p className="small quiet">Any one of these, not all of them, with 2,000 credits. Emails and job applications come from our own runs on DeepSeek in December 2026; the rest are estimates. Your tasks may use more. Claude uses more credits than DeepSeek.</p>
    </div>
  );
}
