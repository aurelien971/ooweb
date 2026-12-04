"use client";

import { useEffect, useState } from "react";

// A "Scroll down" pill fixed at the bottom of the screen, gently bouncing, for people who do not yet know the
// page tells its story as they scroll. It shows from the top of the page through How it works and the examples,
// and goes away once the plain sections begin (Every model, Privacy, Pricing). Pressing it moves on one screen.
//
// The pictures of buttons in How it works (Start task, Submit application) are only pictures; someone may try
// to press them. Pressing anywhere on them moves the page on too, so the press still does what they hoped.
export function ScrollHint() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const end = () => {
      const works = document.getElementById("works");
      return works ? works.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.6 : Infinity;
    };
    const onScroll = () => setShow(window.scrollY < end());
    const onPress = (e: MouseEvent) => {
      const hit = (e.target as HTMLElement).closest?.(".flow .flow-stage");
      if (!hit) return;
      window.scrollBy({ top: Math.round(window.innerHeight * 0.7), behavior: "smooth" });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("click", onPress);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onPress);
    };
  }, []);

  return (
    <button
      type="button"
      className={show ? "scroll-hint on" : "scroll-hint"}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollBy({ top: Math.round(window.innerHeight * 0.8), behavior: "smooth" })}
    >
      Scroll down
      <svg className="icon" aria-hidden="true"><use href="#i-chevron-right" /></svg>
    </button>
  );
}
