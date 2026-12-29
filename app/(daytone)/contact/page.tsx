import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/daytone/contact";
import { Read } from "@/components/daytone/read";

export const metadata: Metadata = {
  title: "Get in touch with Daytone",
  description: "Ask a question, tell us what went wrong or suggest a boring job Daytone should take on.",
};

export default function GetInTouch() {
  return (
    <Read title="Get in touch" lead="A question, a problem, or a boring job it should take on." end={false}>
      <Contact />
      <p className="aside small quiet">Asking for a whole team? Use the <Link href="/enterprise">companies page</Link>. The answer may already be in <Link href="/questions">Questions</Link>.</p>
    </Read>
  );
}
