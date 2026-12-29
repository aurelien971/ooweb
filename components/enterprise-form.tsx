"use client";

import { type FormEvent, useRef, useState } from "react";
import { enquire } from "@/lib/firebase";

// The enterprise enquiry form, in five short steps so it fits on one screen. Sending
// keeps it on our server and emails it to us (functions/enquiry.js). The company is taken from the work email, so it is not asked.
const SIZES = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];
const SEATS = ["1–5", "6–25", "26–100", "100+"];
const WHEN = ["Now", "Within 3 months", "Later this year", "Just exploring"];
const APPS = ["Mail", "Outlook", "Excel", "Google Sheets", "Salesforce", "HubSpot", "LinkedIn", "Xero", "Slack", "Other"];
const NEEDS = ["Single sign-on (SSO)", "A security review", "A data processing agreement", "Paying by invoice", "Using our own AI models"];
const STEPS = ["About you", "Your team", "The work", "What you need", "Timing"];

export function EnterpriseForm() {
  const [sent, setSent] = useState(false);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [apps, setApps] = useState<string[]>([]);
  const form = useRef<HTMLFormElement>(null);
  const flip = (name: string) => setApps((now) => (now.includes(name) ? now.filter((a) => a !== name) : [...now, name]));

  // a step's own fields must be right before moving on
  const fine = () => {
    const box = form.current?.querySelector(`[data-step="${step}"]`);
    if (!box) return true;
    const fields = Array.from(box.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea"));
    return fields.every((f) => f.reportValidity());
  };
  const next = () => {
    if (fine()) setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };
  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) {
      next();
      return;
    }
    if (busy || !fine() || !form.current) return;
    setBusy(true);
    setNote("");
    try {
      const all = new FormData(form.current);
      await enquire(Object.fromEntries([...new Set(all.keys())].map((name) => [name, all.getAll(name).join(", ")])));
      setSent(true);
    } catch (error) {
      const word = (error as Error).message;
      setNote(word === "bad-email" ? "That email address doesn’t look right. Go back and check it." : word === "too-many" ? "That’s a lot of messages. Try again in an hour." : "It didn’t send. Check your connection and try again.");
    }
    setBusy(false);
  };

  if (sent) {
    return (
      <div className="ent-done" role="status">
        <span className="ok-dot big" aria-hidden="true">
          <svg className="icon"><use href="#i-check" /></svg>
        </span>
        <h2>Thank you.</h2>
        <p>We’ll be in touch within one working day.</p>
      </div>
    );
  }

  const box = (i: number) => ({
    "data-step": i,
    className: "ent-step",
    hidden: step !== i,
  });

  return (
    <form ref={form} className="ent-form" onSubmit={send} noValidate>
      <div className="ent-progress" aria-hidden="true">
        {STEPS.map((s, i) => <i key={s} className={i <= step ? "on" : undefined} />)}
      </div>
      <p className="ent-stepname">
        <span>Step {step + 1} of {STEPS.length}</span> · {STEPS[step]}
      </p>

      <fieldset {...box(0)}>
        <legend className="sr-only">About you</legend>
        <div className="ent-row">
          <label className="ent-f">
            <span>First name</span>
            <input name="first" autoComplete="given-name" required />
          </label>
          <label className="ent-f">
            <span>Last name</span>
            <input name="last" autoComplete="family-name" required />
          </label>
        </div>
        <label className="ent-f">
          <span>Work email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </fieldset>

      <fieldset {...box(1)}>
        <legend className="sr-only">Your team</legend>
        <label className="ent-f">
          <span>Job title</span>
          <input name="title" autoComplete="organization-title" />
        </label>
        <div className="ent-row">
          <label className="ent-f">
            <span>Company size</span>
            <select name="size" defaultValue="" required>
              <option value="" disabled>Choose</option>
              {SIZES.map((s) => <option key={s}>{s} people</option>)}
            </select>
          </label>
          <label className="ent-f">
            <span>People who would use Daytone</span>
            <select name="seats" defaultValue="" required>
              <option value="" disabled>Choose</option>
              {SEATS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset {...box(2)}>
        <legend className="sr-only">The work</legend>
        <label className="ent-f">
          <span>What would you like to automate?</span>
          <textarea name="work" rows={4} placeholder="For example: chasing unpaid invoices in Xero and logging replies in Salesforce." required />
        </label>
        <div className="ent-f" role="group" aria-labelledby="ent-apps">
          <span id="ent-apps">Which apps are involved?</span>
          <div className="ent-chips">
            {APPS.map((a) => (
              <button key={a} type="button" className="chip" aria-pressed={apps.includes(a)} onClick={() => flip(a)}>
                {a}
              </button>
            ))}
          </div>
          <input type="hidden" name="apps" value={apps.join(", ")} />
        </div>
      </fieldset>

      <fieldset {...box(3)}>
        <legend className="ent-f-legend">Do you need any of these?</legend>
        <div className="ent-checks">
          {NEEDS.map((n) => (
            <label key={n} className="ent-check">
              <input type="checkbox" name="needs" value={n} />
              <i aria-hidden="true"><svg className="icon"><use href="#i-check" /></svg></i>
              {n}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset {...box(4)}>
        <legend className="sr-only">Timing</legend>
        <label className="ent-f">
          <span>When would you like to start?</span>
          <select name="when" defaultValue="" required>
            <option value="" disabled>Choose</option>
            {WHEN.map((w) => <option key={w}>{w}</option>)}
          </select>
        </label>
        <label className="ent-f">
          <span>Anything else we should know? <em>Optional</em></span>
          <textarea name="note" rows={3} />
        </label>
      </fieldset>

      <div className="ent-nav">
        {step > 0 && (
          <button className="btn line" type="button" onClick={() => setStep((s) => s - 1)}>
            Back
          </button>
        )}
        <button className="btn" type="submit" disabled={busy}>
          {step < STEPS.length - 1 ? "Continue" : busy ? "Sending" : "Send"}
          <svg className="icon" aria-hidden="true"><use href="#i-chevron-right" /></svg>
        </button>
      </div>
      <p className="ent-fine" role="alert">{note}</p>
      <p className="ent-fine">We only use this to reply to you. See our <a href="/privacy">privacy policy</a>.</p>
    </form>
  );
}
