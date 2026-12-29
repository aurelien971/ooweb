"use client";

import { type DragEvent, type FormEvent, useRef, useState } from "react";
import { enquire } from "@/lib/firebase";

const MOST = 4 * 1024 * 1024; // the same limit as functions/enquiry.js

// What is in a file, as base64
const inside = (file: File) => new Promise<string>((done, failed) => {
  const reader = new FileReader();
  reader.onload = () => done(String(reader.result).split(",")[1] || "");
  reader.onerror = () => failed(new Error("bad-cv"));
  reader.readAsDataURL(file);
});

// A message to us, or, with `role`, someone who wants that job. It goes the same way as the Companies form (functions/enquiry.js), which keeps it and emails it on.
// The ten questions are LONG and SHORT below; `ask` is the one only this role gets.
const SHORT: [name: string, question: string, more?: React.InputHTMLAttributes<HTMLInputElement>][] = [
  ["size", "Where do you live?", { autoComplete: "address-level2", maxLength: 40 }],
  ["when", "When could you start?", { maxLength: 60 }],
  ["needs", "What pay would you like?", { maxLength: 120 }],
  ["apps", "A link to your work, if you have one", { type: "url", placeholder: "https://", maxLength: 300, required: false }],
];
const WORK_IN_UK = ["Yes", "I’d need a visa"];
const LONG: [name: string, question: string, most: number][] = [
  ["work", "What’s the best thing you’ve made, and which part was yours?", 3000],
  ["craft", "", 2000],
  ["wrong", "What went wrong at work once, and what did you do?", 1500],
  ["hand", "Which boring job would you hand to Daytone first?", 600],
  ["why", "Why Daytone, and why now?", 1500],
];

export function Contact({ role, ask, hiring }: { role?: string; ask?: string; hiring?: boolean }) {
  const [state, setState] = useState<"" | "busy" | "sent">("");
  const [note, setNote] = useState("");
  const [cv, setCv] = useState<File | null>(null);
  const [over, setOver] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const take = (file?: File | null) => {
    if (!file) return;
    const wrong = !/\.(pdf|docx)$/i.test(file.name) ? "Your CV has to be a PDF or a Word file (.docx)." : file.size > MOST ? "That file is too big. It can be up to 4 MB." : "";
    setNote(wrong);
    if (!wrong) setCv(file);
  };
  const drop = (e: DragEvent) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); };
  const drag = (e: DragEvent) => { e.preventDefault(); setOver(true); };
  // Anywhere on the form takes the file, so a near miss doesn’t open it in place of the page. Only leaving the form counts.
  const leave = (e: DragEvent) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(false); };
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state) return;
    const said = new FormData(e.currentTarget);
    const get = (name: string) => String(said.get(name) || "").trim();
    if (role && !cv) return setNote("Add your CV first.");
    setState("busy");
    setNote("");
    try {
      const answer = await enquire({
        first: get("first"), email: get("email"), work: get("work"),
        ...(role
          ? { job: role, ...Object.fromEntries([...SHORT, ...LONG].map(([name]) => [name, get(name)])), visa: get("visa"), craft: `${ask}\n${get("craft")}`, ...(cv ? { cv: { name: cv.name, data: await inside(cv) } } : {}) }
          : { note: "Sent from the Get in touch page, not the Companies form." }),
      });
      if (cv && !answer.cv) throw new Error("cv-not-sent");
      setState("sent");
    } catch (error) {
      const word = (error as Error).message;
      setNote(word === "bad-email" ? "That email address doesn’t look right." : word === "bad-cv" ? "We couldn’t read that CV. Try saving it as a PDF." : word === "cv-not-sent" ? "Your CV didn’t reach us. Try again in a moment." : word === "too-many" ? "That’s a lot of messages. Try again in an hour." : "It didn’t send. Check your connection and try again.");
      setState("");
    }
  };
  if (state === "sent") return <p className="contact lead" role="status">{role && !hiring ? "Thank you. We’ll write to you when this role opens." : role ? "Thank you. Your application is on its way to us." : "Thank you. Your message is on its way to us."}</p>;
  return (
    <form className={role ? "contact applying" : "contact"} onSubmit={send} {...(role ? { onDragEnter: drag, onDragOver: drag, onDragLeave: leave, onDrop: drop } : {})}>
      <label><span>Your name</span><input name="first" autoComplete="given-name" maxLength={80} required /></label>
      <label><span>Your email</span><input name="email" type="email" autoComplete="email" required /></label>
      {role && (
        <div className="cv" data-over={over}>
          <span>Your CV</span>
          <input ref={picker} id="cv" type="file" accept=".pdf,.docx" aria-label="Your CV, a PDF or a Word file" onChange={(e) => { take(e.target.files?.[0]); e.target.value = ""; }} />
          {cv
            ? <p>{cv.name}<button type="button" onClick={() => { setCv(null); picker.current?.focus(); }}>Remove</button></p>
            : <p>{over ? "Let go to add it" : <>Drop it here, or <label htmlFor="cv">choose a file</label></>}</p>}
        </div>
      )}
      {role ? (
        <>
          {SHORT.map(([name, question, more]) => <label key={name}><span>{question}</span><input name={name} required {...more} /></label>)}
          <fieldset>
            <legend>Can you work in the UK?</legend>
            {WORK_IN_UK.map((x) => <label key={x}><input type="radio" name="visa" value={x} required />{x}</label>)}
          </fieldset>
          {LONG.map(([name, question, most]) => <label key={name} className="long"><span>{question || ask}</span><textarea name={name} rows={2} maxLength={most} required /></label>)}
        </>
      ) : <label><span>Your message</span><textarea name="work" rows={3} maxLength={3000} required /></label>}
      <button className="get" type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending" : role && hiring ? "Apply" : "Send"}</button>
      <p className="small quiet" role="status">{note || <>We only use this to reply to you. See the <a className="link" href="/privacy">privacy policy</a>.</>}</p>
    </form>
  );
}
