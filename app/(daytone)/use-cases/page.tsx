import type { Metadata } from "next";
import Link from "next/link";
import { Read } from "@/components/daytone/read";
import { ThinIcon } from "@/components/daytone/thin";
import { CASES } from "@/lib/cases";

export const metadata: Metadata = {
  title: "What you can automate on a Mac with Daytone",
  description: "Six boring jobs to hand over: email, receipts, the food shop, forms, facts from websites and job applications. See what you say and what you get back.",
};

export default function UseCases() {
  return (
    <Read wide title="What can you hand over?" lead="If you do it again and again, it’s worth a try.">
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
