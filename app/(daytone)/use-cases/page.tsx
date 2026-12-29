import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { ThinIcon } from "@/components/daytone/thin";
import { CASES } from "@/lib/cases";

export const metadata: Metadata = {
  title: "What you can automate on a Mac with Daytone",
  description: "Six jobs that cross your apps: the weekly meeting, follow-ups, what today needs, receipts, a group trip and job applications. Watch each one, start to finish.",
};

export default function UseCases() {
  return (
    <Read wide title="What can you hand over?" lead="The jobs that have you going from app to app. Pick one and watch it.">
      <div className="tiles">
        {CASES.map((c) => (
          <Link key={c.slug} href={`/use-cases/${c.slug}`} style={{ "--hue": `var(--day-${c.hue})` } as React.CSSProperties}>
            <ThinIcon name={c.icon} />
            <h2>{c.name}</h2>
            <p className="small quiet">{c.line}</p>
          </Link>
        ))}
      </div>
    </Read>
  );
}
