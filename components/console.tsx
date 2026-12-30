"use client";

import { type User, onAuthStateChanged, signOut } from "firebase/auth";
import { type Timestamp, collection, doc, getDoc, getDocs, getFirestore, limit, orderBy, query } from "firebase/firestore/lite";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Waiting } from "@/components/clock";
import { inSign } from "@/lib/currency";
import { app, ask, auth, pay, remember } from "@/lib/firebase";
import { carried, openApp, pickedPlan } from "@/lib/mac-app";
import { needsWelcome } from "@/lib/welcome";

// The console: everything about an account in one place. Overview, Usage, Plan and billing, Settings.
// It only ever reads the account (functions/billing.js writes it); buttons ask the server to act.
// Tasks and their results stay on the Mac, so the console shows credits, never the work itself.

type Mine = {
  email?: string;
  name?: string | null;
  photo?: string | null;
  welcome?: { name?: string };
  providers?: string[];
  createdAt?: Timestamp;
  lastSeenAt?: Timestamp;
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
type Tab = "overview" | "usage" | "billing" | "settings";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "i-table" },
  { id: "usage", label: "Usage", icon: "i-clock" },
  { id: "billing", label: "Plan and billing", icon: "i-receipt" },
  { id: "settings", label: "Settings", icon: "i-person" },
];
const PLAN_NAMES: Record<string, string> = { own: "Simple", plus: "Pro", pro: "Pro" };
const LEDGER_NAMES: Record<string, string> = { plan: "Plan credits", topup: "Top-up", auto_topup: "Auto top-up", spend: "Used", plan_ended: "Plan ended" };
const PROVIDER_NAMES: Record<string, string> = { "google.com": "Google", emailLink: "Email link", password: "Email link", "apple.com": "Apple" };
const WORDS: Record<string, string> = {
  "not-open": "This is not open yet.",
  "nothing-to-manage": "There is nothing to manage yet.",
  "card-needed": "Top up once first, so there is a card to use.",
  "sign-in-again": "To delete your account, sign out, sign in again, and delete within ten minutes.",
  "sign-in-needed": "Sign in again to carry on.",
};
const number = (n?: number) => Number(n || 0).toLocaleString("en-US");
const date = (stamp?: Timestamp | null, style: "long" | "short" | "year" = "long") => {
  if (!stamp || !stamp.toDate) return "";
  const opts: Intl.DateTimeFormatOptions =
    style === "year" ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: style === "short" ? "short" : "long" };
  return stamp.toDate().toLocaleDateString("en-GB", opts);
};
const thisMonth = (now: number, stamp?: Timestamp) => {
  if (!now || !stamp || !stamp.toDate) return false;
  const d = stamp.toDate();
  const today = new Date(now);
  return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
};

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
    const found = await getDocs(query(collection(getFirestore(app()), "users", uid, "ledger"), orderBy("at", "desc"), limit(50)));
    return found.docs.map((d) => d.data() as Line);
  } catch {
    return [];
  }
}

// While building the site only: /console?demo=1 shows the console filled with made-up figures, without signing in.
const stamp = (daysAgo: number) => {
  const d = new Date(Date.now() - daysAgo * 864e5);
  return { toDate: () => d, toMillis: () => d.getTime() } as unknown as Timestamp;
};
const demoData = (): { me: Mine; offers: Offers; lines: Line[] } => ({
  me: {
    email: "john.doe@mail.com",
    name: "John Doe",
    providers: ["google.com"],
    createdAt: stamp(64),
    lastSeenAt: stamp(0),
    plan: "plus",
    interval: "year",
    status: "active",
    renewsAt: stamp(-23),
    planCredits: 1240,
    extraCredits: 300,
    stripeCustomerId: "demo",
    autoTopUp: { on: true, below: 200 },
  },
  offers: {
    open: true,
    live: false,
    plans: [
      { item: "plus", name: "Plus", credits: 2000, monthly: { item: "plus_m", price: "$24.70" }, yearly: { item: "plus_y", price: "$19", total: "$228" }, save: 23 },
    ],
    topup: { price: "$10", credits: 1000 },
  },
  lines: [
    { kind: "spend", credits: -96, reason: "Applied to 48 jobs", at: stamp(0) },
    { kind: "spend", credits: -40, reason: "Found 10 leads", at: stamp(1) },
    { kind: "spend", credits: -62, reason: "Sent 62 email follow-ups", at: stamp(2) },
    { kind: "topup", credits: 1000, at: stamp(4) },
    { kind: "spend", credits: -120, reason: "Applied to 60 jobs", at: stamp(5) },
    { kind: "spend", credits: -18, reason: "Filed 18 receipts", at: stamp(7) },
    { kind: "plan", credits: 2000, at: stamp(9) },
    { kind: "spend", credits: -24, reason: "Chased 12 unpaid invoices", at: stamp(11) },
  ],
});

// What happened to the credits, newest first, and the Mac app card: shared by several sections.
const Activity = ({ rows }: { rows: Line[] }) =>
  rows.length ? (
    <ul className="con-list">
      {rows.map((line, i) => (
        <li key={i}>
          <span className="what">{(line.kind === "spend" && line.reason) || LEDGER_NAMES[line.kind] || "Change"}</span>
          <span className="when">{date(line.at, "short")}</span>
          <span className={line.credits < 0 ? "much" : "much in"}>
            {line.credits > 0 ? "+" : "−"}
            {number(Math.abs(line.credits))}
          </span>
        </li>
      ))}
    </ul>
  ) : (
    <p className="con-empty">Nothing yet. When Daytone uses credits on your Mac, it shows here.</p>
  );

const MacCard = ({ user }: { user: User | null }) => (
  <section className="con-card con-mac">
    <div>
      <h2 className="con-label">Daytone for Mac</h2>
      <p className="con-sub">Apple silicon · macOS 13 or later</p>
    </div>
    <div className="con-acts">
      {user && (
        <button className="btn line small" type="button" onClick={() => void openApp(user)}>
          Open the app
        </button>
      )}
      <a className="btn small" href="/downloads/daytone.dmg" download>
        <svg className="icon apple" aria-hidden="true"><use href="#i-apple" /></svg>Download
      </a>
    </div>
  </section>
);

export function Console() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [demo, setDemo] = useState(false);
  const [me, setMe] = useState<Mine>({});
  const [offers, setOffers] = useState<Offers | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [tab, setTab] = useState<Tab>("overview");
  const [note, setNote] = useState("");
  const [doing, setDoing] = useState("");
  const [sure, setSure] = useState(false);
  // the time is read once the page is in the browser, never while it is built
  const [now, setNow] = useState(0);
  const greeted = useRef("");
  // On the way to Stripe with a plan picked: one calm screen, not the console flashing by.
  const [leaving, setLeaving] = useState(false);
  const picked = useSyncExternalStore(() => () => {}, () => !!pickedPlan(), () => false);

  // the section in the address (#usage and so on), so a link or a reload lands on it
  useEffect(() => {
    const pick = () => {
      const h = location.hash.replace("#", "") as Tab;
      setTab(TABS.some((t) => t.id === h) ? h : "overview");
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);
  const go = (t: Tab) => {
    history.replaceState(null, "", t === "overview" ? location.pathname + location.search : `#${t}`);
    setTab(t);
    window.scrollTo({ top: 0 });
  };

  const load = useCallback(async (who: User) => {
    const [mine, forSale, history] = await Promise.all([read<Mine>(`users/${who.uid}`), read<Offers>("public/offers"), recent(who.uid)]);
    setMe({ email: who.email || undefined, name: who.displayName, ...(mine || {}), photo: who.photoURL || mine?.photo || null });
    setOffers(inSign(forSale));
    setLines(history);
    return mine;
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" && /[?&]demo=1/.test(location.search)) {
      queueMicrotask(() => {
        const DEMO = demoData();
        setNow(Date.now());
        setDemo(true);
        setMe(DEMO.me);
        setOffers(DEMO.offers);
        setLines(DEMO.lines);
        setReady(true);
      });
      return;
    }
    // Opened from the Mac app ("Choose a plan"): remembered across the trip to Stripe, so a payment goes back to the app.
    if (/[?&]app=1/.test(location.search)) {
      try {
        sessionStorage.setItem("oo-app", "1");
      } catch {
        /* the person finds their own way back */
      }
    }
    return onAuthStateChanged(auth(), async (who) => {
      if (!who) {
        remember(false);
        const keep = carried();
        router.replace(keep ? `/login${keep}${keep.includes("next=") ? "" : "&next=console"}` : "/login");
        return;
      }
      remember(true);
      setUser(who);
      const paid = /[?&]paid=1/.test(location.search);
      const free = /[?&]free=1/.test(location.search);
      // A plan was picked on the pricing cards: straight on to Stripe. Taken out of the address first, so
      // coming back from Stripe without paying does not send the person there again.
      const plan = pickedPlan();
      if (plan) {
        window.history.replaceState(null, "", `${location.pathname}#billing`);
        setTab("billing");
        setLeaving(true);
        try {
          location.href = String((await pay(plan, "/console")).url);
          return;
        } catch (error) {
          setLeaving(false);
          setNote(WORDS[(error as Error).message] || "The payment page did not open. Try again.");
        }
      }
      // Someone new meets the welcome first, never an empty console.
      const isNew = !paid && !/[?&]app=1/.test(location.search) && needsWelcome(who.uid);
      await load(who);
      if (await isNew) {
        router.replace("/welcome");
        return;
      }
      setNow(Date.now());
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
        window.history.replaceState(null, "", location.pathname + location.hash);
        let fromApp = false;
        try {
          fromApp = sessionStorage.getItem("oo-app") === "1";
          sessionStorage.removeItem("oo-app");
        } catch {
          fromApp = false;
        }
        const got = free ? "Your free trial has started." : "Payment received.";
        setNote(fromApp ? `${got} Taking you back to the app.` : free ? got : `${got} Thank you.`);
        for (let i = 0; i < 8; i += 1) {
          await new Promise((done) => setTimeout(done, 1500));
          const mine = await load(who);
          const at = mine?.updatedAt?.toMillis ? mine.updatedAt.toMillis() : 0;
          if (Date.now() - at < 120000) break;
        }
        // Back to the Mac app, which reads the account again and says welcome.
        if (fromApp) location.href = "onlyonce://paid";
      }
    });
  }, [load, router]);

  // One thing at a time: the button pressed is held until its work is done or the page leaves.
  const run = async (name: string, work: () => Promise<void>) => {
    if (doing) return;
    if (demo) {
      setNote("This is the preview. Nothing happens here.");
      return;
    }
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
  const buy = (item: string) => run(`buy-${item}`, async () => leaveTo((await pay(item, "/console")).url));
  const manage = () => run("manage", async () => leaveTo((await ask("portal", { path: "/console" })).url));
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

  // what the figures say
  const open = !!(offers && offers.open);
  const plan = me.plan && PLAN_NAMES[me.plan] ? me.plan : null;
  const offer = plan && offers?.plans ? offers.plans.find((p) => p.item === plan) : null;
  const topup = open && offers?.topup ? offers.topup : null;
  const credits = (me.planCredits || 0) + (me.extraCredits || 0);
  const allowance = offer?.credits || 0;
  const auto = me.autoTopUp || {};
  const usedMonth = lines.filter((l) => l.kind === "spend" && thisMonth(now, l.at)).reduce((a, l) => a + Math.abs(l.credits), 0);
  const addedMonth = lines.filter((l) => l.credits > 0 && thisMonth(now, l.at)).reduce((a, l) => a + l.credits, 0);
  const runsMonth = lines.filter((l) => l.kind === "spend" && thisMonth(now, l.at)).length;
  const first = me.welcome?.name || (me.name || "").trim().split(/\s+/)[0] || (me.email || "").split("@")[0] || "";
  const hour = now ? new Date(now).getHours() : 12;
  const hello = !now ? "Hello" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const email = me.email || user?.email || "";

  let planNote = "No plan yet";
  if (plan && me.status === "past_due") planNote = "Payment failed. Update your card.";
  else if (plan && me.endsAtPeriodEnd) planNote = `${me.status === "trialing" ? "Free trial, cancelled. " : ""}Ends ${date(me.renewsAt)}`;
  else if (plan) {
    const paidYearly = me.interval === "year" && offer?.yearly;
    const price = offer ? (paidYearly ? `${offer.yearly!.total} a year` : `${offer.monthly.price} a month`) : "";
    planNote = [me.status === "trialing" && "Free trial", price, me.renewsAt && `${me.status === "trialing" ? "starts" : "renews"} ${date(me.renewsAt)}`].filter(Boolean).join(" · ");
  }

  const title = { overview: first ? `${hello}, ${first}` : hello, usage: "Usage", billing: "Plan and billing", settings: "Settings" }[tab];

  if (leaving || picked) {
    return (
      <main id="main" className="sign">
        <Waiting>Taking you to checkout</Waiting>
      </main>
    );
  }

  return (
    <main id="main" className="con" aria-busy={!ready}>
      <aside className="con-side" aria-label="Console">
        <p className="con-who">
          <span className="con-avatar" aria-hidden="true">
            {me.photo ? <img src={me.photo} alt="" width="32" height="32" referrerPolicy="no-referrer" /> : (first || "?").slice(0, 1).toUpperCase()}
          </span>
          <span className="con-who-text">
            <b>{me.name || first || "Your account"}</b>
            <span>{email}</span>
          </span>
        </p>
        <nav className="con-nav">
          {TABS.map((t) => (
            <button key={t.id} type="button" aria-current={tab === t.id ? "page" : undefined} onClick={() => go(t.id)}>
              <svg className="icon" aria-hidden="true"><use href={`#${t.icon}`} /></svg>
              {t.label}
            </button>
          ))}
        </nav>
        <button className="con-out" type="button" onClick={leave} disabled={doing === "signout"}>
          <svg className="icon" aria-hidden="true"><use href="#i-sign-out" /></svg>
          Sign out
        </button>
      </aside>

      <div className="con-main">
        <header className="con-head">
          <h1>{title}</h1>
          {tab === "overview" && <p>{plan ? `${PLAN_NAMES[plan]} · ${number(credits)} credits left` : "Here is your account at a glance."}</p>}
          {tab === "usage" && <p>What Daytone has used, and when. Your tasks and their results stay on your Mac.</p>}
          {tab === "billing" && <p>Your plan, your credits and how you pay.</p>}
          {tab === "settings" && <p>Your details, how you sign in, and your data.</p>}
        </header>

        {note && <p className="con-note" role="status">{note}</p>}

        {ready && tab === "overview" && (
          <>
            <section className="con-stats">
              <div>
                <span className="con-label">Credits left</span>
                <b className="con-big">{number(credits)}</b>
                {allowance > 0 && (
                  <>
                    <span className="con-meter"><i style={{ width: `${Math.min(100, ((me.planCredits || 0) / allowance) * 100)}%` }} /></span>
                    <span className="con-sub">{number(me.planCredits)} of {number(allowance)} plan credits{me.extraCredits ? ` · ${number(me.extraCredits)} extra` : ""}</span>
                  </>
                )}
              </div>
              <div>
                <span className="con-label">Used this month</span>
                <b className="con-big">{number(usedMonth)}</b>
                <span className="con-sub">{runsMonth} {runsMonth === 1 ? "run" : "runs"} this month</span>
              </div>
              <div>
                <span className="con-label">Plan</span>
                <b className="con-big small">{plan ? PLAN_NAMES[plan] : "None yet"}</b>
                <span className="con-sub">{planNote}</span>
              </div>
            </section>

            {credits > 0 && (
              <section className="con-card">
                <h2 className="con-label">Your credits cover about</h2>
                <ul className="con-covers">
                  <li><b>{number(Math.floor(credits / 5.7))}</b><span>job applications</span></li>
                  <li><b>{number(Math.floor(credits / 4))}</b><span>leads</span></li>
                  <li><b>{number(credits)}</b><span>email follow-ups</span></li>
                </ul>
              </section>
            )}

            <section className="con-card">
              <div className="con-card-head">
                <h2 className="con-label">Recent activity</h2>
                {lines.length > 5 && <button className="con-link" type="button" onClick={() => go("usage")}>See all</button>}
              </div>
              <Activity rows={lines.slice(0, 5)} />
            </section>

            <MacCard user={user} />
          </>
        )}

        {ready && tab === "usage" && (
          <>
            <section className="con-stats">
              <div>
                <span className="con-label">Used this month</span>
                <b className="con-big">{number(usedMonth)}</b>
                <span className="con-sub">credits</span>
              </div>
              <div>
                <span className="con-label">Added this month</span>
                <b className="con-big">{number(addedMonth)}</b>
                <span className="con-sub">from your plan and top-ups</span>
              </div>
              <div>
                <span className="con-label">Left</span>
                <b className="con-big">{number(credits)}</b>
                <span className="con-sub">credits</span>
              </div>
            </section>
            <section className="con-card">
              <h2 className="con-label">Activity</h2>
              <Activity rows={lines} />
            </section>
          </>
        )}

        {ready && tab === "billing" && (
          <>
            <section className="con-card">
              <div className="con-row">
                <div>
                  <h2 className="con-label">Plan</h2>
                  <p className="con-big small">{plan ? PLAN_NAMES[plan] : "None yet"}</p>
                  {plan && <p className="con-sub">{planNote}</p>}
                </div>
                {!plan && (
                  <Link className="btn small" href="/#pricing">
                    Pick a plan
                  </Link>
                )}
                {plan && me.stripeCustomerId && (
                  <button className="btn line small" type="button" onClick={manage} disabled={doing === "manage"}>
                    Change or cancel
                  </button>
                )}
              </div>
            </section>

            {(credits > 0 || topup) && (
              <section className="con-card">
                <div className="con-row">
                  <div>
                    <h2 className="con-label">Credits</h2>
                    <p className="con-big">{number(credits)}</p>
                    <p className="con-sub">
                      {plan && me.planCredits && !me.endsAtPeriodEnd && me.renewsAt ? `${me.status === "trialing" ? "Your 2,000 credits start" : "Plan credits refill"} ${date(me.renewsAt)}` : topup ? `${topup.price} adds ${number(topup.credits)}` : ""}
                    </p>
                  </div>
                  {topup && (
                    <button className="btn small" type="button" onClick={() => buy("topup")} disabled={doing === "buy-topup"}>
                      Top up · {topup.price}
                    </button>
                  )}
                </div>
                {topup && (
                  <div className="con-row con-line">
                    <div>
                      <p className="con-row-title" id="auto-title">Auto top-up</p>
                      <p className="con-sub">
                        {auto.on && auto.lastError
                          ? "Your card was refused. Update it under Payment and invoices."
                          : `Adds ${number(topup.credits)} for ${topup.price} when you drop below ${number(auto.below || Math.max(1, Math.round(topup.credits * 0.2)))}.`}
                      </p>
                    </div>
                    <button className="switch" type="button" role="switch" aria-checked={!!auto.on} aria-labelledby="auto-title" onClick={toggleAuto} disabled={doing === "auto"} />
                  </div>
                )}
              </section>
            )}

            {me.stripeCustomerId && (
              <section className="con-card">
                <div className="con-row">
                  <div>
                    <h2 className="con-label">Payment and invoices</h2>
                    <p className="con-sub">Change your card, download invoices and update your billing address.</p>
                  </div>
                  <button className="btn line small" type="button" onClick={manage} disabled={doing === "manage"}>
                    Open
                  </button>
                </div>
              </section>
            )}

            <section className="con-card con-row">
              <div>
                <h2 className="con-label">For a whole team</h2>
                <p className="con-sub">Credits at volume, single sign-on and one invoice.</p>
              </div>
              <Link className="btn line small" href="/enterprise">Get in touch</Link>
            </section>

            {open && offers?.live === false && <p className="con-fine">Test mode. No real payment is taken.</p>}
          </>
        )}

        {ready && tab === "settings" && (
          <>
            <section className="con-card">
              <h2 className="con-label">Profile</h2>
              <dl className="con-dl">
                <div><dt>Name</dt><dd>{me.name || "Not given"}</dd></div>
                <div><dt>Email</dt><dd>{email}</dd></div>
                <div><dt>Signs in with</dt><dd>{(me.providers || []).map((p) => PROVIDER_NAMES[p] || p).join(", ") || "Email link"}</dd></div>
                <div><dt>Member since</dt><dd>{date(me.createdAt, "year") || "Today"}</dd></div>
                <div><dt>Last seen</dt><dd>{date(me.lastSeenAt, "year") || "Today"}</dd></div>
              </dl>
            </section>

            <section className="con-card">
              <h2 className="con-label">Your data</h2>
              <ul className="con-facts">
                <li><svg className="icon" aria-hidden="true"><use href="#i-mac" /></svg>Your tasks, results and files stay on your Mac. They are never sent here.</li>
                <li><svg className="icon" aria-hidden="true"><use href="#i-key" /></svg>Your AI keys are kept in your Mac keychain, not in your account.</li>
                <li><svg className="icon" aria-hidden="true"><use href="#i-lock" /></svg>Your account holds only your email, your plan, your credits and when you signed in.</li>
              </ul>
              <p className="con-more"><Link className="textlink" href="/privacy"><span>Read the privacy policy</span><svg className="icon" aria-hidden="true"><use href="#i-arrow-right" /></svg></Link></p>
            </section>

            <MacCard user={user} />

            <section className="con-card con-danger">
              {sure ? (
                <>
                  <h2 className="con-label">Delete your account?</h2>
                  <p className="con-sub">This removes your account and cancels any plan. It cannot be undone.</p>
                  <div className="con-actions">
                    <button className="btn line small" type="button" onClick={() => setSure(false)}>Keep it</button>
                    <button className="btn small danger" type="button" onClick={remove} disabled={doing === "delete"}>Delete</button>
                  </div>
                </>
              ) : (
                <div className="con-row">
                  <div>
                    <h2 className="con-label">Delete account</h2>
                    <p className="con-sub">Removes your account and cancels any plan.</p>
                  </div>
                  <button className="btn line small" type="button" onClick={() => setSure(true)}>Delete</button>
                </div>
              )}
            </section>
          </>
        )}

        {demo && <p className="con-fine">Preview with made-up figures. Only shown while building the site.</p>}
      </div>
    </main>
  );
}
