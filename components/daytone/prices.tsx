"use client";

import { useState } from "react";
import { useSign } from "@/lib/currency";
import { PLANS, TRIAL } from "@/lib/plans";

// The two prices, from lib/plans.ts, in two boxes, and a low one for companies under them. Three sizes only: the price, the name,
// and one small size for everything else. With `onPick` the buttons hand over the plan (the welcome); without, they are links.
const BOTH = ["Unlimited tasks", "Learns by watching you once"];
const Yes = () => <svg className="yes" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.600 3.200 3.200L13 5" /></svg>;
const No = () => <svg className="no" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.500 4.500 7 7M11.500 4.500l-7 7" /></svg>;

export function Prices({ onPick }: { onPick?: (plan: string) => void }) {
  const [every, setEvery] = useState<"month" | "year">("year");
  const sign = useSign();
  return (
    <>
      <div className="every glass small" role="group" aria-label="How often to pay" data-every={every}>
        <button type="button" aria-pressed={every === "month"} onClick={() => setEvery("month")}>Monthly</button>
        <button type="button" aria-pressed={every === "year"} onClick={() => setEvery("year")}>Yearly</button>
      </div>
      <div className="plans small">
        {PLANS.map((plan) => (
          <div key={plan.name} className="glass">
            <h3>{plan.name}</h3>
            <p className="price" key={every}>{sign}{plan[every]}</p>
            <p className="quiet">a month{every === "year" && `, ${sign}${plan.billed} yearly`}</p>
            {every === "year" && <p className="first">First {TRIAL.days} days free{plan.ai && `, with ${TRIAL.credits} credits`}</p>}
            <ul>
              {BOTH.map((what) => <li key={what}><Yes />{what}</li>)}
              {plan.ai ? <li><Yes />AI included, 2,000 credits a month</li> : <li><No />No AI, bring your own key</li>}
            </ul>
            {onPick ? (
              <button type="button" className="get" onClick={() => onPick(plan.item[every])}>{every === "year" ? "Try" : "Get"} {plan.name}</button>
            ) : (
              <a className="get" href={`/login?plan=${plan.item[every]}`}>{every === "year" ? "Try" : "Get"} {plan.name}</a>
            )}
          </div>
        ))}
      </div>
      {!onPick && (
        <div className="teams glass small">
          <h3>Enterprise</h3>
          <p className="quiet">One invoice for your whole team</p>
          <a className="get soft" href="/enterprise">Get in touch</a>
        </div>
      )}
    </>
  );
}
