"use client";

import { type FormEvent, useState } from "react";
import { enquire } from "@/lib/firebase";

// A message to us, or, with `role`, someone who wants that job. It goes the same way as the Companies form (functions/enquiry.js), which keeps it and emails it on.
export function Contact({ role, hiring }: { role?: string; hiring?: boolean }) {
  const [state, setState] = useState<"" | "busy" | "sent">("");
  const [note, setNote] = useState("");
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state) return;
    const said = new FormData(e.currentTarget);
    const get = (name: string) => String(said.get(name) || "").trim();
    setState("busy");
    setNote("");
    try {
      await enquire({
        first: get("first"), email: get("email"), work: get("work"),
        ...(role
          ? { title: `${hiring ? "Applying for" : "Interested in"}: ${role}`, apps: get("link"), when: get("when"), needs: [get("place") && `Lives in: ${get("place")}`, get("pay") && `Pay: ${get("pay")}`].filter(Boolean).join(". "), note: "Sent from the Careers page. “Wants to automate” is what they have made, and “Apps” is their link." }
          : { note: "Sent from the Get in touch page, not the Companies form." }),
      });
      setState("sent");
    } catch (error) {
      const word = (error as Error).message;
      setNote(word === "bad-email" ? "That email address doesn’t look right." : word === "too-many" ? "That’s a lot of messages. Try again in an hour." : "It didn’t send. Check your connection and try again.");
      setState("");
    }
  };
  if (state === "sent") return <p className="contact lead" role="status">{role && !hiring ? "Thank you. We’ll write to you when this role opens." : role ? "Thank you. Your application is on its way to us." : "Thank you. Your message is on its way to us."}</p>;
  return (
    <form className="contact glass" onSubmit={send}>
      <label><span>Your name</span><input name="first" autoComplete="given-name" maxLength={80} required /></label>
      <label><span>Your email</span><input name="email" type="email" autoComplete="email" required /></label>
      {role && <>
        <label><span>A link to your work</span><input name="link" type="url" placeholder="https://" maxLength={300} required /></label>
        <label><span>Where you live</span><input name="place" autoComplete="country-name" maxLength={120} /></label>
        <label><span>The pay you’d like</span><input name="pay" maxLength={120} /></label>
        <label><span>When you could start</span><input name="when" maxLength={60} /></label>
      </>}
      <label className="all-wide"><span>{role ? "Something you made that you’re proud of" : "Your message"}</span><textarea name="work" rows={6} maxLength={3000} required /></label>
      <button className="get" type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending" : role && hiring ? "Apply" : "Send"}</button>
      <p className="small quiet" role="status">{note || <>We only use this to reply to you. See the <a className="link" href="/privacy">privacy policy</a>.</>}</p>
    </form>
  );
}
