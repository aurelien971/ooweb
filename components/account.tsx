"use client";

import { type User, onAuthStateChanged, signOut } from "firebase/auth";
import { type Timestamp, collection, doc, getDoc, getDocs, getFirestore, limit, orderBy, query } from "firebase/firestore/lite";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { inSign } from "@/lib/currency";
import { app, ask, auth, pay, remember } from "@/lib/firebase";

// What the server keeps for an account (see functions/billing.js). The page only ever reads it.
type Mine = {
  plan?: string;
  interval?: "month" | "year" | null;
  status?: string;
  renewsAt?: Timestamp | null;
  endsAtPeriodEnd?: boolean;
  planCredits?: number;
  extraCredits?: number;
  stripeCustomerId?: string;
  updatedAt?: Timestamp;
  autoTopUp?: { on?: boolean; below?: number; lastError?: string | null };
};
type Plan = {
  item: string;
  name: string;
  credits: number;
  ticks?: string[] | null;
  monthly: { item: string; price: string };
  yearly?: { item: string; price: string; total: string } | null;
  save?: number;
};
type Offers = { open?: boolean; live?: boolean; plans?: Plan[]; topup?: { price: string; credits: number } | null };
type Line = { kind: string; credits: number; reason?: string | null; at?: Timestamp };

const PLAN_NAMES: Record<string, string> = { own: "Simple", plus: "Pro", pro: "Pro" };
const LEDGER_NAMES: Record<string, string> = { plan: "Plan credits", topup: "Top-up", auto_topup: "Auto top-up", spend: "Used", plan_ended: "Plan ended" };
const WORDS: Record<string, string> = {
  "not-open": "This is not open yet.",
  "nothing-to-manage": "There is nothing to manage yet.",
  "card-needed": "Top up once first, so there is a card to use.",
  "sign-in-again": "To delete your account, sign out, sign in again, and delete within ten minutes.",
  "sign-in-needed": "Sign in again to carry on.",
};
const number = (n?: number) => Number(n || 0).toLocaleString("en-US");
const day = (stamp?: Timestamp | null, short?: boolean) =>
  stamp && stamp.toDate ? stamp.toDate().toLocaleDateString("en-GB", { day: "numeric", month: short ? "short" : "long" }) : "";

async function read<T>(path: string): Promise<T | null> {
  try {
    const snap = await getDoc(doc(getFirestore(app()), path));
    return snap.exists() ? (snap.data() as T) : null;
  } catch {
    return null;
  }
}
async function recent(uid: string): Promise<Line[]> {
  try {
    const found = await getDocs(query(collection(getFirestore(app()), "users", uid, "ledger"), orderBy("at", "desc"), limit(10)));
    return found.docs.map((d) => d.data() as Line);
  } catch {
    return [];
  }
}

// The account page: who is signed in, their plan, their credits, and what happened to them.
export function Account() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [me, setMe] = useState<Mine>({});
  const [offers, setOffers] = useState<Offers | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [note, setNote] = useState("");
  const [doing, setDoing] = useState("");
  const [yearly, setYearly] = useState(true);
  const [sure, setSure] = useState(false);
  const greeted = useRef("");

  const load = useCallback(async (who: User) => {
    const [mine, forSale, history] = await Promise.all([read<Mine>(`users/${who.uid}`), read<Offers>("public/offers"), recent(who.uid)]);
    setMe(mine || {});
    setOffers(inSign(forSale));
    setLines(history);
    return mine;
  }, []);

  useEffect(() => {
    return onAuthStateChanged(auth(), async (who) => {
      if (!who) {
        remember(false);
        router.replace("/login");
        return;
      }
      remember(true);
      setUser(who);
      const paid = /[?&]paid=1/.test(location.search);
      const free = /[?&]free=1/.test(location.search);
      await load(who);
      setReady(true);
      // Tell the server who is here: it makes the account the first time and notes the sign-in.
      if (greeted.current !== who.uid) {
        greeted.current = who.uid;
        ask<{ created?: boolean }>("hello", { where: "web" })
          .then((result) => {
            if (result.created) void load(who);
          })
          .catch(() => {});
      }
      // Back from Stripe: the payment is confirmed to us a moment later, so look a few times.
      if (paid) {
        window.history.replaceState(null, "", location.pathname);
        setNote(free ? "Your free trial has started." : "Payment received. Thank you.");
        for (let i = 0; i < 8; i += 1) {
          await new Promise((done) => setTimeout(done, 1500));
          const mine = await load(who);
          const at = mine?.updatedAt?.toMillis ? mine.updatedAt.toMillis() : 0;
          if (Date.now() - at < 120000) break;
        }
      }
    });
  }, [load, router]);

  // One thing at a time: the button pressed is held until its work is done or the page leaves.
  const run = async (name: string, work: () => Promise<void>) => {
    if (doing) return;
    setDoing(name);
    setNote("");
    try {
      await work();
    } catch (error) {
      setNote(WORDS[(error as Error).message] || "That did not work. Try again.");
    }
    setDoing("");
  };
  const leaveTo = (url: unknown) =>
    new Promise<void>(() => {
      location.href = String(url);
    });
  const buy = (item: string) => run(`buy-${item}`, async () => leaveTo((await pay(item, "/account")).url));
  const manage = () => run("manage", async () => leaveTo((await ask("portal", { path: "/account" })).url));
  const toggleAuto = () =>
    run("auto", async () => {
      const set = await ask<{ on: boolean; below?: number }>("autoTopUp", { on: !(me.autoTopUp && me.autoTopUp.on) });
      setMe((now) => ({ ...now, autoTopUp: { ...(now.autoTopUp || {}), ...set, lastError: null } }));
    });
  const leave = () =>
    run("signout", async () => {
      await signOut(auth());
      remember(false);
      router.replace("/");
    });
  const remove = () =>
    run("delete", async () => {
      await ask("deleteAccount");
      remember(false);
      await signOut(auth()).catch(() => {});
      router.replace("/");
    });

  const open = !!(offers && offers.open);
  const plan = me.plan && PLAN_NAMES[me.plan] ? me.plan : null;
  const offer = plan && offers?.plans ? offers.plans.find((p) => p.item === plan) : null;
  const forSale = open && offers?.plans ? offers.plans : [];
  const topup = open && offers?.topup ? offers.topup : null;
  const choosing = !plan && forSale.length > 0;
  const credits = (me.planCredits || 0) + (me.extraCredits || 0);
  const auto = me.autoTopUp || {};

  let planNote = "Plans open soon.";
  if (plan && me.status === "past_due") planNote = "Payment failed. Update your card under Manage.";
  else if (plan && me.endsAtPeriodEnd) planNote = `${me.status === "trialing" ? "Free trial, cancelled. " : ""}Ends ${day(me.renewsAt)}`;
  else if (plan) {
    const paidYearly = me.interval === "year" && offer?.yearly;
    const priceNote = offer ? (paidYearly ? `${offer.yearly!.total} a year` : `${offer.monthly.price} a month`) : "";
    planNote = [me.status === "trialing" && "Free trial", priceNote, me.renewsAt && `${me.status === "trialing" ? "starts" : "renews"} ${day(me.renewsAt)}`].filter(Boolean).join(" · ");
  }
  const anyYearly = forSale.some((p) => p.yearly);
  const bestSave = Math.max(0, ...forSale.map((p) => p.save || 0));

  let creditsNote = "";
  if (plan && me.planCredits && !me.endsAtPeriodEnd && me.renewsAt) creditsNote = `${me.status === "trialing" ? "Your 2,000 credits start" : "Plan credits refill"} ${day(me.renewsAt)}`;
  else if (topup) creditsNote = `${topup.price} adds ${number(topup.credits)}`;

  return (
    <main id="main" className="me" aria-busy={!ready}>
      <header className="me-head">
        <div>
          <h1>Account</h1>
          <p className="me-email">{user?.email || ""}</p>
        </div>
        <button className="btn line small" type="button" onClick={leave} disabled={doing === "signout"}>
          Sign out
        </button>
      </header>

      {note && (
        <p className="me-note" role="status">
          {note}
        </p>
      )}

      {ready && (
        <>
      <section className="card lit" aria-labelledby="plan-title">
        {choosing ? (
          <>
            <div className="card-head">
              <h2 className="card-label" id="plan-title">
                Choose a plan
              </h2>
              {anyYearly && (
                <div className="period small" role="group" aria-label="How often to pay">
                  <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>
                    Monthly
                  </button>
                  <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
                    Yearly {bestSave > 0 && <span className="save">Save {bestSave}%</span>}
                  </button>
                </div>
              )}
            </div>
            <ul className="offers">
              {forSale.map((p) => {
                const pick = yearly && p.yearly ? p.yearly : p.monthly;
                return (
                <li key={p.item}>
                  <div>
                    <p className="offer-name">{p.name}</p>
                    <p className="offer-price">
                      <b>{pick.price}</b> <span>a month</span>
                    </p>
                    <p className="card-sub">{yearly && p.yearly ? `${p.yearly.total} billed once a year` : "Billed every month"}</p>
                    <p className="offer-ticks">
                      {(p.ticks && p.ticks.length ? p.ticks : [`${number(p.credits)} credits a month`, "No key needed"]).map((tick) => (
                        <span key={tick}>
                          <svg className="icon" aria-hidden="true">
                            <use href="#i-check" />
                          </svg>
                          {tick}
                        </span>
                      ))}
                    </p>
                  </div>
                  <button className="btn" type="button" onClick={() => buy(pick.item)} disabled={doing === `buy-${pick.item}`}>
                    Choose
                  </button>
                </li>
                );
              })}
            </ul>
          </>
        ) : (
          <div className="card-main">
            <div>
              <h2 className="card-label" id="plan-title">
                Plan
              </h2>
              <p className="card-big">{plan ? PLAN_NAMES[plan] : "None yet"}</p>
              <p className="card-sub">{planNote}</p>
            </div>
            {plan && me.stripeCustomerId && (
              <button className="btn line small" type="button" onClick={manage} disabled={doing === "manage"}>
                Manage
              </button>
            )}
          </div>
        )}
      </section>

      {(credits > 0 || topup) && (
        <section className="card" aria-labelledby="credits-title">
          <div className="card-main">
            <div>
              <h2 className="card-label" id="credits-title">
                Credits
              </h2>
              <p className="card-big figure">{number(credits)}</p>
              <p className="card-sub">{creditsNote}</p>
            </div>
            {topup && (
              <button className="btn small" type="button" onClick={() => buy("topup")} disabled={doing === "buy-topup"}>
                Top up
              </button>
            )}
          </div>
          {topup && (
            <div className="card-row">
              <div>
                <p className="card-row-title" id="auto-title">
                  Auto top-up
                </p>
                <p className="card-sub">
                  {auto.on && auto.lastError
                    ? "Your card was refused. Update it under Manage."
                    : `Adds ${number(topup.credits)} for ${topup.price} when you drop below ${number(auto.below || Math.max(1, Math.round(topup.credits * 0.2)))}.`}
                </p>
              </div>
              <button className="switch" type="button" role="switch" aria-checked={!!auto.on} aria-labelledby="auto-title" onClick={toggleAuto} disabled={doing === "auto"} />
            </div>
          )}
        </section>
      )}

      {lines.length > 0 && (
        <section className="card" aria-labelledby="activity-title">
          <h2 className="card-label" id="activity-title">
            Activity
          </h2>
          <ul className="activity">
            {lines.map((line, i) => (
              <li key={i}>
                <span className="what">{(line.kind === "spend" && line.reason) || LEDGER_NAMES[line.kind] || "Change"}</span>
                <span className="when">{day(line.at, true)}</span>
                <span className={line.credits < 0 ? "much out" : "much"}>
                  {line.credits > 0 ? "+" : "−"}
                  {number(Math.abs(line.credits))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {open && offers?.live === false && <p className="fine">Test mode. No real payment is taken.</p>}

      <div className="me-end">
        {sure ? (
          <div className="me-sure">
            <p>This removes your account and cancels any plan. It cannot be undone.</p>
            <div className="me-sure-row">
              <button className="btn line small" type="button" onClick={() => setSure(false)}>
                Keep it
              </button>
              <button className="btn small" type="button" onClick={remove} disabled={doing === "delete"}>
                Delete
              </button>
            </div>
          </div>
        ) : (
          <p>
            <button className="quiet" type="button" onClick={() => setSure(true)}>
              Delete account
            </button>
          </p>
        )}
      </div>
        </>
      )}
    </main>
  );
}
