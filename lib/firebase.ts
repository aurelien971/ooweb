// The connection to the onlyonce account service, used only in the browser.
// These values are public by design: what someone may read is decided by the database rules, not by hiding them.
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const CONFIG = {
  apiKey: "AIzaSyBco2PyWaVHjCpQ7YKcpbAQDSADtzcjU-Q",
  authDomain: "onlyonce-mac.firebaseapp.com",
  projectId: "onlyonce-mac",
  appId: "1:310335978606:web:a0cc19295d348b802a7a7f",
};
const API = "https://europe-west1-onlyonce-mac.cloudfunctions.net";

export const app = () => (getApps().length ? getApp() : initializeApp(CONFIG));
export const auth = () => getAuth(app());

// Ask the server to do something as the person signed in. Failures carry a short word the pages know how to say.
export async function ask<T = Record<string, unknown>>(name: string, data?: Record<string, unknown>): Promise<T> {
  const user = auth().currentUser;
  if (!user) throw new Error("sign-in-needed");
  const response = await fetch(`${API}/${name}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${await user.getIdToken()}` },
    body: JSON.stringify({ data: data || {} }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || body.error) throw new Error((body.error && body.error.message) || "try-again");
  return (body.result || {}) as T;
}

// Lets every page say "Account" instead of "Sign in" straight away, without loading any of this first.
export function remember(signedIn: boolean) {
  document.documentElement.toggleAttribute("data-in", signedIn);
  try {
    if (signedIn) localStorage.setItem("oo-in", "1");
    else localStorage.removeItem("oo-in");
  } catch {
    /* private browsing: the link just says "Sign in" on the next visit */
  }
}
