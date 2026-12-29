import { doc, getDoc, getFirestore } from "firebase/firestore/lite";
import { app, ask } from "./firebase";

// The welcome: three small questions and a plan, once, for someone new. The answers are kept with their account
// (functions/welcome.js); this browser also remembers that it was done, so nobody is ever asked twice in a row.
export type Answers = { name?: string; use?: "personal" | "business"; task?: string };
const DONE = "oo-welcomed";

export async function needsWelcome(uid: string): Promise<boolean> {
  try {
    if (localStorage.getItem(DONE) === uid) return false;
  } catch {
    return false;
  }
  const look = getDoc(doc(getFirestore(app()), "users", uid)).then((snap) => {
    const mine = snap.data();
    return !mine?.welcome?.doneAt && (!mine?.plan || mine.plan === "free");
  });
  const enough = new Promise<boolean>((give) => setTimeout(() => give(false), 5000));
  return Promise.race([look, enough]).catch(() => false);
}

// Saved one after the other, without making anyone wait. A failure costs an answer, never the sign-up.
let line: Promise<unknown> = Promise.resolve();
export const tell = (answers: Answers & { done?: boolean }) => (line = line.then(() => ask("welcome", answers)).catch(() => {}));

export function finished(uid: string, answers: Answers) {
  try {
    localStorage.setItem(DONE, uid);
  } catch {
    /* the account remembers it too */
  }
  const saved = tell({ ...answers, done: true });
  return Promise.race([saved, new Promise((go) => setTimeout(go, 2500))]);
}
