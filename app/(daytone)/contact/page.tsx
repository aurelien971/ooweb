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
    <Read title="Get in touch" lead="Ask a question, tell us what went wrong, or name a boring job Daytone should take on." end={false}>
      <Contact />
      <p className="small quiet" style={{ marginTop: 24 }}>Asking for a whole team? Use the <Link href="/enterprise">companies page</Link>. The answer may already be in <Link href="/questions">Questions</Link>.</p>
    </Read>
  );
}
