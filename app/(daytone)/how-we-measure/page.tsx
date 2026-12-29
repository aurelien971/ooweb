import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import "@/components/daytone/plain.css";

export const metadata: Metadata = {
  title: "How we measure what a Daytone task costs",
  description: "How many credits a task uses in Daytone, how we counted, which numbers are measured and which are estimates.",
};

// The same numbers as components/daytone/outcomes.tsx. Measure again before changing one.
export default function HowWeMeasure() {
  return (
    <Read title="How we measure" lead="Where the numbers on our pricing page come from.">
      <div className="plain">
        <table>
          <thead><tr><th scope="col">One task</th><th scope="col">Credits</th><th scope="col">Based on</th></tr></thead>
          <tbody>
            <tr><td>An email read and sorted</td><td>1</td><td>95 emails</td></tr>
            <tr><td>A job application</td><td>5.5</td><td>702 applications</td></tr>
            <tr><td>A receipt put in a table</td><td>About 2</td><td>An estimate</td></tr>
          </tbody>
        </table>
        <h2>How we counted</h2>
        <ul>
          <li>We took the AI cost of our own real runs in December 2026 and divided it by what got done.</li>
          <li>Tries that failed are counted in the job applications.</li>
          <li>All of it ran on DeepSeek. Claude uses more credits.</li>
          <li>A run that gets something done uses at least 5 credits, and at least 1 for each thing it does. Reading an email took 0.8 of AI, so it counts as 1.</li>
          <li>One credit is worth one cent. The plan with AI has 2,000 a month.</li>
          <li>We round down. 2,000 credits is about 360 applications, so we say 350.</li>
        </ul>
        <h2>What this can’t tell you</h2>
        <p>These are our tasks, not yours. Long pages, slow websites and extra questions all use more. Try one item first and see what it used.</p>
        <p>Not included: how often a task gets it right. We haven’t measured that well enough to give a number.</p>
        <p><Link href="/pricing">See the prices</Link></p>
      </div>
    </Read>
  );
}
