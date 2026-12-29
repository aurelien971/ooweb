"use client";

import {
  type AuthProvider,
  type User,
  GoogleAuthProvider,
  isSignInWithEmailLink,
  onAuthStateChanged,
  sendSignInLinkToEmail,
  signInWithEmailLink,
  signInWithPopup,
} from "firebase/auth";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ThinIcon } from "@/components/daytone/thin";
import { Waiting } from "@/components/clock";
import { askLink, auth, pay, remember } from "@/lib/firebase";
import { carried, openApp, pickedPlan } from "@/lib/mac-app";
import { needsWelcome } from "@/lib/welcome";

const KEPT_EMAIL = "oo-email";
const USUAL = "";
const WORDS: Record<string, string> = {
  "auth/invalid-email": "That email address does not look right.",
  "auth/missing-email": "Type your email address first.",
  "auth/invalid-action-code": "That link has expired or was already used. Ask for a new one.",
  "auth/expired-action-code": "That link has expired. Ask for a new one.",
  "auth/too-many-requests": "Too many tries. Wait a while, then try again.",
  "auth/quota-exceeded": "Too many emails have been sent today. Use Google, or try tomorrow.",
  "auth/network-request-failed": "No connection. Check your internet and try again.",
  "auth/popup-blocked": "Your browser blocked the sign-in window. Allow pop-ups for this site and try again.",
  "auth/operation-not-allowed": "That is not ready yet. Use your email for now.",
  "auth/unauthorized-domain": "Signing in is not allowed from this address yet.",
  "auth/account-exists-with-different-credential": "You have signed in another way before. Use that way again.",
};
const QUIET = ["auth/popup-closed-by-user", "auth/cancelled-popup-request", "auth/user-cancelled"];

// How someone got here, known only in the browser: through the emailed link, already signed in, or neither.
const arrival = () => {
  try {
    if (new URLSearchParams(location.search).get("oobCode") && localStorage.getItem(KEPT_EMAIL)) return "link";
    return localStorage.getItem("oo-in") === "1" ? (pickedPlan() ? "paying" : "in") : "";
  } catch {
    return "";
  }
};

// An emailed link works once, so finishing a sign-in must never be tried twice for the same address.
let finishing = "";

// The sign-in page: a link by email, or Google. No passwords.
export function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [note, setNote] = useState({ text: USUAL, wrong: false });
  const [app, setApp] = useState<"" | "done" | "failed">("");
  const [who, setWho] = useState<User | null>(null);
  const input = useRef<HTMLInputElement>(null);
  // What is on its way, said on one calm screen, so the form never flashes past someone who does not need it: a link just
  // opened from the email, someone already signed in, someone on the way to pay.
  const [entering, setEntering] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [out, setOut] = useState(false);
  const [stuck, setStuck] = useState(false);
  const here = useSyncExternalStore(() => () => {}, arrival, () => "loading");

  const fail = (error: unknown) => {
    const code = (error as { code?: string }).code || "";
    if (QUIET.includes(code)) return setNote({ text: USUAL, wrong: false });
    setNote({ text: WORDS[code] || "That did not work. Try again.", wrong: true });
  };

  const finish = async (address: string) => {
    if (finishing === location.href) return;
    finishing = location.href;
    setBusy(true);
    try {
      await signInWithEmailLink(auth(), address, location.href);
      try {
        localStorage.removeItem(KEPT_EMAIL);
      } catch {
        /* nothing was kept */
      }
    } catch (error) {
      setBusy(false);
      setStuck(true);
      setConfirming(false);
      window.history.replaceState(null, "", location.pathname + carried());
      fail(error);
    }
  };

  useEffect(() => {
    // Opened from the Mac app: once signed in, the account's tokens go back to the app through its
    // own link, and the app is signed in. The tokens are the same ones this browser holds; nothing
    // passes through a server.
    const search = new URLSearchParams(location.search);
    const fromApp = search.get("app") === "1";
    // The app sent the person to choose a plan but this browser was not signed in: after signing in, the
    // console, still marked as from the app, so the payment finds its way back.
    const toConsole = fromApp && search.get("next") === "console";
    // A plan was picked on the pricing cards: the console takes it straight to Stripe.
    const plan = pickedPlan();
    // Already signed in, or just became so: go to the account, or back to the app.
    const since = performance.now();
    const stop = onAuthStateChanged(auth(), async (user) => {
      if (!user) {
        setOut(true);
        return;
      }
      remember(true);
      setStuck(false);
      setEntering(true);
      // Someone new is welcomed first: a few questions, then the plan. Someone from the app goes back to it.
      if (!fromApp) {
        const isNew = await needsWelcome(user.uid);
        // long enough to be read, so the screen does not blink
        await new Promise((go) => setTimeout(go, Math.max(0, 1000 - (performance.now() - since))));
        if (isNew) {
          router.replace(`/welcome${carried()}`);
          return;
        }
      }
      if (plan) {
        setLeaving(true);
        // remembered across the trip to Stripe, so a payment goes back to the app
        if (fromApp) {
          try {
            sessionStorage.setItem("oo-app", "1");
          } catch {
            /* the person finds their own way back */
          }
        }
        pay(plan, "/console")
          .then((result) => {
            location.href = result.url;
          })
          // the console tries once more and says what went wrong
          .catch(() => router.replace(`/console?plan=${plan}${fromApp ? "&app=1" : ""}#billing`));
        return;
      }
      if (toConsole) {
        router.replace("/console?app=1#billing");
        return;
      }
      if (fromApp) {
        setEntering(false);
        setBusy(true);
        setWho(user);
        openApp(user)
          .then(() => setApp("done"))
          .catch(() => setApp("failed"))
          .finally(() => setBusy(false));
        return;
      }
      router.replace("/console");
    });
    // Opened from the emailed link. On the same browser we know the address; elsewhere we ask for it.
    const arriving = window.setTimeout(() => {
      if (!isSignInWithEmailLink(auth(), location.href)) return;
      let kept = "";
      try {
        kept = localStorage.getItem(KEPT_EMAIL) || "";
      } catch {
        kept = "";
      }
      if (kept) void finish(kept);
      else {
        setConfirming(true);
        setNote({ text: "Type the address the link was sent to.", wrong: false });
      }
    }, 0);
    return () => {
      window.clearTimeout(arriving);
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    const address = email.trim();
    if (!address) return fail({ code: "auth/missing-email" });
    if (confirming) return finish(address);
    setBusy(true);
    try {
      try {
        await askLink(address, carried());
      } catch (error) {
        const word = (error as Error).message;
        if (word === "too-many") throw { code: "auth/too-many-requests" };
        if (word === "bad-email") throw { code: "auth/invalid-email" };
        // our own email could not go out: Firebase sends its plain one, so nobody is locked out
        await sendSignInLinkToEmail(auth(), address, { url: `${location.origin}/login${carried()}`, handleCodeInApp: true });
      }
      try {
        localStorage.setItem(KEPT_EMAIL, address);
      } catch {
        /* they will be asked for it again */
      }
      setSentTo(address);
    } catch (error) {
      fail(error);
    }
    setBusy(false);
  };

  const withWindow = async (provider: AuthProvider) => {
    if (busy) return;
    setBusy(true);
    setNote({ text: USUAL, wrong: false });
    try {
      await signInWithPopup(auth(), provider);
    } catch (error) {
      fail(error);
    }
    setBusy(false);
  };
  // always shows which account is being used, rather than a window that flashes past
  const google = () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    return withWindow(provider);
  };

  const again = () => {
    setSentTo("");
    setNote({ text: USUAL, wrong: false });
    window.setTimeout(() => input.current?.focus(), 0);
  };

  if (here === "loading") return null;
  if (!app && !stuck) {
    if (leaving || (here === "paying" && !out)) return <Waiting>Taking you to checkout</Waiting>;
    if (entering || here === "link" || (here === "in" && !out)) return <Waiting>Signing in</Waiting>;
  }

  if (app === "done" || app === "failed") {
    return (
      <div className="sign">
        <h1>{app === "done" ? "Back to Daytone" : "That did not work"}</h1>
        <p>
          {app === "done" ? "You are signed in. If your browser asks, let it open Daytone." : "Open Daytone on your Mac and press Sign in again."}
        </p>
        {app === "done" && who && (
          <button className="get" type="button" onClick={() => void openApp(who).catch(() => setApp("failed"))}>
            Open Daytone
          </button>
        )}
      </div>
    );
  }

  if (sentTo) {
    return (
      <div className="sign">
        <ThinIcon name="mail" />
        <h1>Check your email</h1>
        <p>
          The link is on its way to <strong>{sentTo}</strong>
        </p>
        <button className="plain small" type="button" onClick={again}>
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <div className="sign">
      <h1>{confirming ? "Confirm your email" : "Sign in"}</h1>
      {!confirming && (
        <button className="get google" type="button" onClick={google} disabled={busy}>
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" />
            <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" />
            <path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" />
            <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" />
          </svg>
          Continue with Google
        </button>
      )}
      <form onSubmit={submit} noValidate>
        <label className="sr-only" htmlFor="email">
          Your email
        </label>
        <input
          ref={input}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <button className="get" type="submit" disabled={busy}>
          {confirming ? "Continue" : "Email me a link"}
        </button>
      </form>
      <p className={note.wrong ? "said small wrong" : "said small"} role="status">
        {note.text}
      </p>
    </div>
  );
}
