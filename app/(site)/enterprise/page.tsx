import type { Metadata } from "next";
import { EnterpriseForm } from "@/components/enterprise-form";

export const metadata: Metadata = {
  title: "Automate your team’s repetitive work on Mac",
  description: "Tell us what your team does again and again on their Macs. We’ll show you what Daytone can take off their hands, and what it would cost.",
};

// Enterprise: what a company gets on the left, the enquiry form on the right.
export default function Enterprise() {
  return (
    <main id="main" className="ent">
      <div className="wrap ent-grid">
        <div className="ent-intro">
          <span className="kicker">Enterprise</span>
          <h1 className="display two"><span>Buy back your</span><span>team’s time.</span></h1>
          <p className="ent-lede">Tell us what your team does again and again. We’ll show you what Daytone can take off their hands, and what it would cost.</p>
          <ul className="ent-points">
            <li>
              <svg className="icon" aria-hidden="true"><use href="#i-person" /></svg>
              <div><strong>A named person to help</strong><span>From the first call to the first hundred tasks.</span></div>
            </li>
            <li>
              <svg className="icon" aria-hidden="true"><use href="#i-lock" /></svg>
              <div><strong>Single sign-on and admin controls</strong><span>Choose who can use it, and see what it costs.</span></div>
            </li>
            <li>
              <svg className="icon" aria-hidden="true"><use href="#i-mac" /></svg>
              <div><strong>Your work stays on your Macs</strong><span>A security review, a contract and a data processing agreement.</span></div>
            </li>
            <li>
              <svg className="icon" aria-hidden="true"><use href="#i-receipt" /></svg>
              <div><strong>Credits at volume</strong><span>One invoice for the whole company.</span></div>
            </li>
          </ul>
        </div>
        <div className="ent-card">
          <h2 className="ent-card-title">Get in touch</h2>
          <EnterpriseForm />
        </div>
      </div>
    </main>
  );
}
