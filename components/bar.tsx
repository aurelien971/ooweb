"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// The top bar: logo, sections, sign in, download.
//
// On the homepage it floats over the hero with no background of its own, the way Terafab's does: a frost that
// fades out downwards appears behind it once the page moves, the "onlyonce" wordmark slides away into the
// logo in a small white chip, and the links and Download button only arrive once the hero is behind you
// (the hero has its own Download button). On every other page it is the plain bar.
export function Bar() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setPast(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Account pages (sign in, the console) are about you, not the product: no section links there.
  const onAccountPages = pathname === "/login" || pathname === "/account" || pathname.startsWith("/console");
  const onConsole = pathname.startsWith("/console");
  const cls = ["bar", scrolled && "scrolled", home && "home", home && past && "past"].filter(Boolean).join(" ");

  return (
    <header className={cls}>
      <div className="frost" aria-hidden="true"><span></span><span></span></div>
      <div className="wrap">
        <Link className="brand" href="/" aria-label="onlyonce, home">
          <span className="brand-mark">
            <img className="mark-on-dark" src="/assets/mark-dark.svg" width="26" height="26" alt="" />
            <img className="mark-on-chip" src="/assets/mark.svg" width="26" height="26" alt="" />
          </span>
          <span className="brand-word">onlyonce</span>
        </Link>
        {onAccountPages ? (
          <span className="links" aria-hidden="true" />
        ) : (
          <nav className="links" aria-label="Sections">
            <Link href="/#how">How it works</Link>
            <Link href="/#privacy">Privacy</Link>
            <Link href="/#pricing">Pricing</Link>
          </nav>
        )}
        <div className="bar-end">
          {pathname !== "/login" && (
            <Link className="bar-link when-out" href="/login">
              Sign in / Sign up
            </Link>
          )}
          {!onConsole && (
            <Link className="bar-link when-in" href="/console">
              Console
            </Link>
          )}
          <a className="btn small" href="/downloads/onlyonce.dmg" download>
            <svg className="icon apple" aria-hidden="true"><use href="#i-apple"/></svg>Download
          </a>
        </div>
      </div>
    </header>
  );
}
