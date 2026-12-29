import Link from "next/link";

// What a month's 2,000 credits come to, any one of them. Measured on the owner's own runs on DeepSeek, December 2026:
// 5.5 credits a job application (702, failed tries included), 0.8 an email read and sorted (95), which counts as 1: the least for each thing done. A receipt is taken as 2
// credits, an estimate. Measure again before changing a number.
const ROWS: [many: string, what: string][] = [["2,000", "emails read and sorted"], ["1,000", "receipts put in a table"], ["350", "job applications"]];

export function Outcomes() {
  return (
    <div className="outcomes">
      <h2>One month of Pro could be</h2>
      <ul>{ROWS.map(([many, what]) => <li key={what}><strong>{many}</strong>{what}</li>)}</ul>
      <p className="small quiet">Any one of these, on DeepSeek. Claude uses more. Receipts are an estimate. <Link href="/how-we-measure">How we measure</Link></p>
    </div>
  );
}
