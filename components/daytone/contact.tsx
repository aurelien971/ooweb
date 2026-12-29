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
export function Contact({ role, hiring }: { role?: string; hiring?: boolean }) {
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
    if (role && !cv && !get("link")) return setNote("Add your CV or a link to your work.");
    setState("busy");
    setNote("");
    try {
      const answer = await enquire({
        first: get("first"), email: get("email"), work: get("work"),
        ...(role
          ? { job: role, apps: get("link"), when: get("when"), size: get("place"), needs: get("pay"), ...(cv ? { cv: { name: cv.name, data: await inside(cv) } } : {}) }
          : { note: "Sent from the Get in touch page, not the Companies form." }),
      });
      if (cv && !answer.cv) throw new Error("cv-not-sent");
      setState("sent");
    } catch (error) {
      const word = (error as Error).message;
      setNote(word === "bad-email" ? "That email address doesn’t look right." : word === "bad-cv" ? "We couldn’t read that CV. Try saving it as a PDF." : word === "cv-not-sent" ? "Your CV didn’t reach us. Try again, or add a link to it instead." : word === "too-many" ? "That’s a lot of messages. Try again in an hour." : "It didn’t send. Check your connection and try again.");
      setState("");
    }
  };
  if (state === "sent") return <p className="contact lead" role="status">{role && !hiring ? "Thank you. We’ll write to you when this role opens." : role ? "Thank you. Your application is on its way to us." : "Thank you. Your message is on its way to us."}</p>;
  return (
    <form className="contact glass" onSubmit={send} {...(role ? { onDragEnter: drag, onDragOver: drag, onDragLeave: leave, onDrop: drop } : {})}>
      <label><span>Your name</span><input name="first" autoComplete="given-name" maxLength={80} required /></label>
      <label><span>Your email</span><input name="email" type="email" autoComplete="email" required /></label>
      {role && <>
        <label><span>A link to your work</span><input name="link" type="url" placeholder="https://" maxLength={300} /></label>
        <label><span>Where you live</span><input name="place" autoComplete="country-name" maxLength={40} /></label>
        <label><span>The pay you’d like</span><input name="pay" maxLength={120} /></label>
        <label><span>When you could start</span><input name="when" maxLength={60} /></label>
      </>}
      <label className="all-wide"><span>{role ? "Something you made that you’re proud of" : "Your message"}</span><textarea name="work" rows={6} maxLength={3000} required /></label>
      {role && (
        <div className="all-wide cv" data-over={over}>
          <input ref={picker} id="cv" type="file" accept=".pdf,.docx" aria-label="Your CV, a PDF or a Word file" onChange={(e) => { take(e.target.files?.[0]); e.target.value = ""; }} />
          <svg className="thin" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.500h7l4.500 4.500v12.500H7zM14 3.500V8h4.500M10 12.500h5M10 16h5" /></svg>
          {cv
            ? <p><strong>{cv.name}</strong> <button type="button" onClick={() => { setCv(null); picker.current?.focus(); }}>Remove</button></p>
            : <p>{over ? "Let go to add it" : <>Drag your CV here, or <label htmlFor="cv">choose a file</label></>}<small>PDF or Word, up to 4 MB</small></p>}
        </div>
      )}
      <button className="get" type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending" : role && hiring ? "Apply" : "Send"}</button>
      <p className="small quiet" role="status">{note || <>We only use this to reply to you. See the <a className="link" href="/privacy">privacy policy</a>.</>}</p>
    </form>
  );
}
