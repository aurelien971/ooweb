"use client";

import Link from "next/link";
import { useState } from "react";

// Paying for the year is the headline price. Paying month by month costs more.
// Keep these in step with the Stripe prices made by functions/setup/stripe-setup.js.
// The credit plans say roughly what their credits cover: an application takes about 2 credits, finding a lead
// about 4, an email follow-up about 1.
type Plan = {
  id: string;
  name: string;
  badge?: { text: string; beta?: boolean };
  monthly?: string;
  yearly?: string;
  yearTotal?: string;
  custom?: string;
  ticks: string[];
  covers?: string[];
  cta: { label: string; href: string };
};

const PLANS: Plan[] = [
  {
    id: "own",
    name: "Your own key",
    badge: { text: "Beta", beta: true },
    monthly: "$8.99",
    yearly: "$4.99",
    yearTotal: "$59.88",
    ticks: ["Bring your own AI key", "Works with every model", "Everything stays on your Mac"],
    cta: { label: "Select", href: "/login?plan=own" },
  },
  {
    id: "plus",
    name: "Plus",
    badge: { text: "Coming soon" },
    monthly: "$24.70",
    yearly: "$19",
    yearTotal: "$228",
    ticks: ["2,000 credits included", "No key needed"],
    covers: ["1,000 job applications", "500 leads", "2,000 email follow-ups"],
    cta: { label: "Select", href: "/login?plan=plus" },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    custom: "Let’s talk",
    ticks: ["Credits at volume", "Single sign-on and admin controls", "A security review and a contract", "A named person to help"],
    cta: { label: "Get in touch", href: "/enterprise" },
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <>
      <div className="period reveal" role="group" aria-label="How often to pay">
        <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>
          Monthly
        </button>
        <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
          Yearly <span className="save">Save 44%</span>
        </button>
      </div>
      <ul className="plans three">
        {PLANS.map((plan, i) => (
          <li key={plan.id} className="plan reveal" style={{ "--d": `${i * 100}ms` } as React.CSSProperties}>
            <div className="plan-top">
              <h3>{plan.name}</h3>
              {plan.badge && <span className={plan.badge.beta ? "soon beta" : "soon"}>{plan.badge.text}</span>}
            </div>
            {plan.custom ? (
              <>
                <p className="price">
                  <span className="amount">{plan.custom}</span>
                </p>
                <p className="billed">For teams and companies</p>
              </>
            ) : (
              <>
                <p className="price">
                  <span className="amount">{yearly ? plan.yearly : plan.monthly}</span>
                  <span className="per">a month</span>
                </p>
                <p className="billed">{yearly ? `${plan.yearTotal} billed once a year` : "Billed every month"}</p>
              </>
            )}
            <ul className="ticks">
              {plan.ticks.map((tick) => (
                <li key={tick}>
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  {tick}
                </li>
              ))}
            </ul>
            {plan.covers && (
              <ul className="covers" aria-label="Enough for about">
                {plan.covers.map((c) => (
                  <li key={c}>≈ {c}</li>
                ))}
              </ul>
            )}
            <Link className={plan.custom ? "btn line" : "btn"} href={plan.cta.href}>
              {plan.cta.label}
              <svg className="icon" aria-hidden="true">
                <use href="#i-chevron-right" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
