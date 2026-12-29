"use client";

import { useState } from "react";
import { useSign } from "@/lib/currency";
import { PLANS } from "@/lib/plans";

// The two prices, from lib/plans.ts: a name, a number, the one thing that is different, a button. Everything else about
// them is on /pricing. With `onPick` the buttons hand over the plan (the welcome); without, they are links.
export function Prices({ onPick }: { onPick?: (plan: string) => void }) {
  const [every, setEvery] = useState<"month" | "year">("year");
  const sign = useSign();
  return (
    <>
      <div className="every small" role="group" aria-label="How often to pay" data-every={every}>
        <button type="button" aria-pressed={every === "month"} onClick={() => setEvery("month")}>Monthly</button>
        <button type="button" aria-pressed={every === "year"} onClick={() => setEvery("year")}>Yearly</button>
      </div>
      <div className="plans">
        {PLANS.map((plan) => {
          const look = plan.ai ? "get" : "get soft";
          return (
            <div key={plan.name}>
              <h3>{plan.name}</h3>
              <p className="price" key={every}>{sign}{plan[every]}</p>
              <p className="small quiet">a month{every === "year" && `, ${sign}${plan.billed} yearly`}</p>
              <p className="differs">{plan.ai ? "AI included" : "Bring your own AI key"}</p>
              {onPick ? (
                <button type="button" className={look} onClick={() => onPick(plan.item[every])}>Get {plan.name}</button>
              ) : (
                <a className={look} href={`/login?plan=${plan.item[every]}`}>Get {plan.name}</a>
              )}
            </div>
          );
        })}
      </div>
      <p className="tiny quiet">{PLANS[1].name} comes with 2,000 AI credits a month.{!onPick && <> For a company? <a className="link" href="/enterprise">Get in touch</a></>}</p>
    </>
  );
}
