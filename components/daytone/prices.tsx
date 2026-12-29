"use client";

import { useState } from "react";
import { useSign } from "@/lib/currency";
import { PLANS } from "@/lib/plans";
import { ThinIcon } from "./thin";

// The two prices, from lib/plans.ts, and a quiet line for companies under them.
const BOTH = ["Unlimited tasks", "Learns by watching you once"];
const Yes = () => <svg className="yes" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.6 3.2 3.2L13 5" /></svg>;
const No = () => <svg className="no" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>;

// With `onPick` the buttons hand over the plan (the welcome); without, they are links (the home page).
export function Prices({ onPick }: { onPick?: (plan: string) => void }) {
  const [every, setEvery] = useState<"month" | "year">("year");
  const sign = useSign();
  const chevron = <svg className="go" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.500 4.500 4.500L6 12.500" /></svg>;
  const go = <>Continue{chevron}</>;
  return (
    <>
      <div className="every glass small" role="group" aria-label="How often to pay" data-every={every}>
        <button type="button" aria-pressed={every === "month"} onClick={() => setEvery("month")}>Monthly</button>
        <button type="button" aria-pressed={every === "year"} onClick={() => setEvery("year")}>Yearly</button>
      </div>
      <div className="plans">
        {PLANS.map((plan) => (
          <div key={plan.year} className="glass">
            <div className="plan-top">
              <h3>
                <picture>
                  <source media="(prefers-color-scheme: dark)" srcSet="/daytone/wordmark-small-on-dark.svg" />
                  <img src="/daytone/wordmark-small-on-light.svg" width="132" height="21" alt="Daytone" />
                </picture>
                {plan.ai && <span>+ AI</span>}
              </h3>
              {!plan.ai && <span className="tag"><ThinIcon name="key" />Needs an AI key</span>}
            </div>
            <p className="price" key={every}>{sign}{plan[every]} <span className="small quiet">a month</span></p>
            <p className="small quiet">{every === "year" ? `${sign}${plan.billed} yearly` : "\u00a0"}</p>
            <ul className="small">
              {BOTH.map((what) => <li key={what}><Yes />{what}</li>)}
              {plan.ai ? <li><Yes />AI included, 2,000 monthly credits</li> : <li><No /><span>No AI included <span className="own">(<ThinIcon name="key" />bring your own key)</span></span></li>}
            </ul>
            {onPick ? (
              <button type="button" className="get" onClick={() => onPick(plan.item[every])}>{go}</button>
            ) : (
              <a className="get" href={`/login?plan=${plan.item[every]}`}>{go}</a>
            )}
          </div>
        ))}
      </div>
      {!onPick && (
        <div className="teams glass">
          <h3>Enterprise</h3>
          <p className="small quiet">One invoice for your whole team, and a person to help</p>
          <a className="get" href="/enterprise">Get in touch{chevron}</a>
        </div>
      )}
      <p className="small quiet">Not sure what a key is? Pick Daytone + AI.</p>
    </>
  );
}
