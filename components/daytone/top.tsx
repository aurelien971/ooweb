"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Get } from "./get";

// Whether this browser is signed in, as lib/firebase.ts leaves it, so the bar says "Console" and not "Sign in".
const listen = (changed: () => void) => {
  window.addEventListener("storage", changed);
  return () => window.removeEventListener("storage", changed);
};
const signedIn = () => {
  try {
    return localStorage.getItem("oo-in") === "1";
  } catch {
    return false;
  }
};

// The bar at the top. Its download button waits until the one in the circle has gone, so there are never two.
export function Top({ download }: { download: string }) {
  const [past, setPast] = useState(false);
  const inside = useSyncExternalStore(listen, signedIn, () => false);

  useEffect(() => {
    const button = document.querySelector(".hero .get");
    if (!button) return;
    const watch = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), { rootMargin: "-64px 0px 0px" });
    watch.observe(button);
    return () => watch.disconnect();
  }, []);

  return (
    <header className="top small">
      <a className="home" href="#" aria-label="Daytone beta, back to the top">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcSet="/daytone/wordmark-small-on-dark.svg" />
          <img src="/daytone/wordmark-small-on-light.svg" width="140" height="22" alt="" />
        </picture>
        <span className="beta">Beta</span>
      </a>
      <nav aria-label="Main">
        <a className="wide" href="#pricing">Pricing</a>
        <a href={inside ? "/console" : "/login"}>{inside ? "Console" : "Sign in"}</a>
        {past && <Get href={download}>Download</Get>}
      </nav>
    </header>
  );
}
