import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { ThinIcon } from "@/components/daytone/thin";
import { GROUPS, GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Daytone guides: your first task, step by step",
  description: "Never automated anything? Short guides for Mac: set up your first task, know what to say, prepare a meeting, sort receipts, and fix what went wrong.",
};

export default function Guides() {
  return (
    <Read wide title="Guides" lead="Never automated anything? Start at the top. Each one takes a minute or two.">
      <div className="shelves">
        {GROUPS.map((group) => (
          <div key={group}>
            <h2>{group}</h2>
            <ul>
              {GUIDES.filter((g) => g.group === group).map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} style={{ "--hue": `var(--day-${g.hue})` } as React.CSSProperties}>
                    <ThinIcon name={g.icon} />
                    <span><strong>{g.title}</strong><span className="small quiet">{g.line}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Read>
  );
}
