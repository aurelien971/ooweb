import type { User } from "firebase/auth";

// Hands this sign-in to the Mac app through its own link, onlyonce://signin. The tokens are the ones this
// browser holds; nothing passes through a server. Nothing happens if the app is not installed.
export async function openApp(user: User) {
  const idToken = await user.getIdToken();
  const back = new URLSearchParams({ refreshToken: user.refreshToken, idToken, uid: user.uid, email: user.email || "" });
  location.href = `onlyonce://signin#${back.toString()}`;
}

// The plans the pricing cards can ask for, by the names the server knows them by.
// Plus joins once it is on sale in Stripe (functions/setup/stripe-setup.js)
const PICKS = ["own", "own_yearly"];
export const pickedPlan = () => {
  const plan = new URLSearchParams(location.search).get("plan") || "";
  return PICKS.includes(plan) ? plan : "";
};

// What a sign-in must not lose on its way round: came from the app, where to go next, the plan picked.
export function carried() {
  const now = new URLSearchParams(location.search);
  const keep = new URLSearchParams();
  if (now.get("app") === "1") keep.set("app", "1");
  if (now.get("next") === "console") keep.set("next", "console");
  if (pickedPlan()) keep.set("plan", pickedPlan());
  const text = keep.toString();
  return text ? `?${text}` : "";
}
