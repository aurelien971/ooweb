"use client";

import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Clock, Waiting } from "@/components/clock";
import { ask, auth, pay } from "@/lib/firebase";
import { carried, pickedPlan } from "@/lib/mac-app";
import { type Answers, finished, needsWelcome, tell } from "@/lib/welcome";
import { Prices } from "./prices";

// Someone new, one question at a time: a name, who it is for, a first task, a plan. Every question can be skipped, each
// answer is saved as it is given, and the clock fills as they go. Someone who chose a plan on the home page is not asked again.
const IDEAS = {
  personal: ["Sort my inbox", "Do the food shop", "Find a home", "Apply for jobs"],
  business: ["Sort my inbox", "List my receipts", "Find new customers", "Compare prices"],
};
const STEPS = 4;
const Go = () => <svg className="go" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.500 4.500 4.500L6 12.500" /></svg>;

export function Welcome() {
  const router = useRouter();
  const [uid, setUid] = useState("");
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [use, setUse] = useState<Answers["use"]>();
  const [task, setTask] = useState("");
  const [paying, setPaying] = useState(false);
  const [note, setNote] = useState("");
  const [demo, setDemo] = useState(false); // ?demo=1 while developing: nobody signed in, nothing saved
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" && /[?&]demo=1/.test(location.search)) {
      queueMicrotask(() => {
        setDemo(true);
        setUid("demo");
      });
      return;
    }
    // Back from the payment page with the browser's own button: the page returns as it was left, so let go of the wait.
    const back = (event: PageTransitionEvent) => event.persisted && setPaying(false);
    window.addEventListener("pageshow", back);
    const stop = onAuthStateChanged(auth(), async (who) => {
      if (!who) return router.replace(`/login${carried()}`);
      if (!(await needsWelcome(who.uid))) return router.replace(`/console${carried()}`);
      void ask("hello", { where: "web" }).catch(() => {});
      setName((typed) => typed || (who.displayName || "").trim().split(/\s+/)[0]);
      setUid(who.uid);
    });
    return () => {
      window.removeEventListener("pageshow", back);
      stop();
    };
  }, [router]);

  // The next question is ready to answer: the cursor is in its box, or its heading is read out.
  useEffect(() => {
    if (uid) (box.current?.querySelector("input") || box.current?.querySelector("h1"))?.focus({ preventScroll: true });
  }, [uid, step]);

  const checkout = async (plan: string, answers: Answers = {}) => {
    setPaying(true);
    setNote("");
    if (demo) return;
    try {
      const [, opened] = await Promise.all([finished(uid, answers), pay(plan, "/console")]);
      location.assign(opened.url);
    } catch {
      setPaying(false);
      setStep(3);
      setNote("The payment page did not open. Try again.");
    }
  };
  const next = (answers: Answers) => {
    if (!demo && Object.keys(answers).length) void tell(answers);
    setStep((at) => at + 1);
  };
  const lastQuestion = (what: string) => {
    const answer: Answers = what.trim() ? { task: what.trim() } : {};
    const plan = pickedPlan();
    if (plan) void checkout(plan, answer);
    else next(answer);
  };
  const later = async () => {
    if (demo) return;
    await finished(uid, {});
    router.replace("/console");
  };
  const typed = (answer: () => void) => (event: FormEvent) => {
    event.preventDefault();
    answer();
  };

  if (paying) return <Waiting>Taking you to checkout</Waiting>;
  if (!uid) return <Waiting>Signing in</Waiting>;

  return (
    <div className={step === 3 ? "ask last-one" : "ask"} data-step={step} ref={box}>
      <Clock done={(step + 1) / STEPS} size={step === 3 ? 48 : 72} />
      <div className="asked" key={step}>
        {step === 0 && (
          <form onSubmit={typed(() => next(name.trim() ? { name: name.trim() } : {}))}>
            <h1><label htmlFor="name">What should we call you?</label></h1>
            <input id="name" name="name" autoComplete="given-name" maxLength={60} placeholder="Your name" value={name} onChange={(event) => setName(event.target.value)} />
            <div className="then">{name.trim() && <button className="get" type="submit">Continue<Go /></button>}</div>
          </form>
        )}
        {step === 1 && (
          <>
            <h1 tabIndex={-1}>{name.trim() ? `Hi ${name.trim()}. ` : ""}What’s it for?</h1>
            <div className="picks two">
              {(["personal", "business"] as const).map((kind) => (
                <button key={kind} type="button" aria-pressed={use === kind} onClick={() => { setUse(kind); next({ use: kind }); }}>
                  {kind === "personal" ? "Personal" : "Business"}
                </button>
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <form onSubmit={typed(() => lastQuestion(task))}>
            <h1><label htmlFor="task">Any task in mind?</label></h1>
            <input id="task" name="task" autoComplete="off" maxLength={200} placeholder="Type it here" value={task} onChange={(event) => setTask(event.target.value)} />
            <div className="then">
              {task.trim() ? (
                <button className="get" type="submit">Continue<Go /></button>
              ) : (
                <div className="picks">
                  {IDEAS[use || "personal"].map((idea) => (
                    <button key={idea} type="button" onClick={() => { setTask(idea); lastQuestion(idea); }}>{idea}</button>
                  ))}
                </div>
              )}
            </div>
          </form>
        )}
        {step === 3 && (
          <>
            <h1 tabIndex={-1}>Pick your plan</h1>
            <Prices onPick={(plan) => void checkout(plan)} />
            <p className="small" role="status">{note}</p>
          </>
        )}
      </div>
      <p className="ask-foot small">
        {step > 0 && <button type="button" onClick={() => { setNote(""); setStep(step - 1); }}>Back</button>}
        {step < 3 && <button type="button" onClick={() => (step === 2 ? lastQuestion("") : next({}))}>Skip</button>}
        {step === 3 && <button type="button" onClick={later}>Not now</button>}
      </p>
    </div>
  );
}
