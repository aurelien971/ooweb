"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
// Elements already brought in, so coming back to a page does not replay them.
const done = new WeakSet<Element>();

// Sections fade up a few pixels as they come into view.
//
// The styles hide them only when scripts are running (the "js" class set before paint), and this plays
// the animation itself rather than adding a class: nothing in the page's markup is changed, so it can
// never disagree with what the server sent. It also watches the page for elements that appear later
// (another page, or a part that redraws itself), so nothing is ever left hidden.
export function Motion() {
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const bring = (el: Element) => {
      if (done.has(el)) return;
      done.add(el);
      if (el.matches(".reveal")) {
        const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
        el.animate(
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 800, delay, easing: EASE, fill: "both" },
        );
      }
    };

    const seen =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                // in view, or already scrolled past in one quick move: either way it must be shown
                const past = entry.boundingClientRect.bottom < 0;
                if (!entry.isIntersecting && !past) return;
                seen?.unobserve(entry.target);
                bring(entry.target);
              });
            },
            // the top margin reaches far above the screen, so a section jumped over in one quick scroll still counts as seen
            { rootMargin: "10000px 0px -8% 0px", threshold: 0 },
          )
        : null;

    // What this run is already watching. An element counts as done only once it has been brought in,
    // so if this effect is set up twice (React does so on purpose while developing) nothing is lost.
    const watching = new WeakSet<Element>();
    const watch = () => {
      // People who ask for less motion get everything in place at once (the styles show it for them).
      if (calm) return;
      document.querySelectorAll(".reveal").forEach((el) => {
        if (done.has(el) || watching.has(el)) return;
        watching.add(el);
        // anything already above the screen (the page was opened part way down) is shown at once
        if (seen && el.getBoundingClientRect().bottom >= 0) seen.observe(el);
        else bring(el);
      });
    };

    watch();
    const changes = new MutationObserver(watch);
    changes.observe(document.body, { childList: true, subtree: true });
    return () => {
      changes.disconnect();
      seen?.disconnect();
    };
  }, []);

  return null;
}
