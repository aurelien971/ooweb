import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { PLANS, TRIAL } from "@/lib/plans";
import { WHAT } from "@/lib/site";
import "@/components/daytone/plain.css";

export const metadata: Metadata = {
  title: "Daytone press kit: facts and logos",
  description: "Facts about Daytone for Mac, a short description to copy, and the logo and icon to download.",
};

const [own, ai] = PLANS;

export default function Press() {
  return (
    <Read title="Press" lead="Writing about Daytone? Take what you need." end={false}>
      <div className="plain">
        <h2>In one line</h2>
        <p>{WHAT}</p>
        <h2>Facts</h2>
        <ul>
          <li><strong>Name:</strong> Daytone. It’s not related to Daytona.</li>
          <li><strong>First version:</strong> 8 December 2026, under its old name, onlyonce</li>
          <li><strong>Runs on:</strong> Macs with an Apple chip, macOS 13 or later</li>
          <li><strong>Price:</strong> from ${own.year} a month with your own AI key, or ${ai.year} with AI included, paid yearly. The first {TRIAL.days} days are free</li>
          <li><strong>Now:</strong> in beta. See <Link href="/changelog">what’s new</Link></li>
        </ul>
        <h2>Logo and icon</h2>
        <figure>
          <img className="on-light" src="/daytone/wordmark-small-on-light.svg" alt="Daytone logo for light backgrounds" width={320} height={51} />
          <figcaption><a href="/daytone/wordmark-small-on-light.svg" download="daytone-logo-light.svg">Logo for light backgrounds, SVG</a></figcaption>
        </figure>
        <figure>
          <img className="on-dark" src="/daytone/wordmark-small-on-dark.svg" alt="Daytone logo for dark backgrounds" width={320} height={51} />
          <figcaption><a href="/daytone/wordmark-small-on-dark.svg" download="daytone-logo-dark.svg">Logo for dark backgrounds, SVG</a></figcaption>
        </figure>
        <ul>
          <li><a href="/daytone/icon.svg" download="daytone-icon.svg">App icon, SVG</a></li>
          <li><a href="/daytone/icon-256.png" download="daytone-icon.png">App icon, PNG</a></li>
        </ul>
        <h2>Something else?</h2>
        <p><Link href="/contact">Write to us</Link>.</p>
      </div>
    </Read>
  );
}
