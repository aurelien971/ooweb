import Link from "next/link";
import { Sky } from "./sky";
import "./calm.css";

// The page for one small thing at a time: signing in, the welcome. The logo in its corner and one thing in the middle.
export function Calm({ children }: { children: React.ReactNode }) {
  return (
    <div className="day calm">
      <Sky />
      <header>
        <Link href="/" aria-label="Daytone, home">
          <picture>
            <source media="(prefers-color-scheme: dark)" srcSet="/daytone/wordmark-small-on-dark.svg" />
            <img src="/daytone/wordmark-small-on-light.svg" width="140" height="22" alt="" />
          </picture>
        </Link>
      </header>
      <main id="main">{children}</main>
    </div>
  );
}
