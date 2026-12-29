import type { Metadata } from "next";
import Link from "next/link";
import { Folds, type Asked } from "@/components/daytone/folds";
import { Money } from "@/components/daytone/money";
import { Read } from "@/components/daytone/read";
import { PLANS } from "@/lib/plans";

const [own, ai] = PLANS;

export const metadata: Metadata = {
  title: "Questions about Daytone, answered",
  description: "Do you need to code? Does it send things without asking? What does the AI see? Does it run while you sleep? Short, straight answers about Daytone for Mac.",
};

const GROUPS: { id: string; name: string; asked: Asked[] }[] = [
  { id: "basics", name: "The basics", asked: [
    ["Do you need to know how to code?", "No. You write what you want in your own words, or show it once."],
    ["Which apps does it work with?", "Websites, your Mac’s Mail app and other apps on your Mac. Some websites don’t allow automated use, so check their rules first."],
    ["Can it read files?", "Yes: photos, scans, receipts, PDFs and Word files. It can’t move, change or delete the files in your folders."],
    ["Can it run by itself?", "Yes. Give a task a time, like every morning at 8. Your Mac has to be on, with Daytone open."],
    ["What if your Mac was asleep?", "The task runs once when your Mac is back. Closing a laptop’s lid puts it to sleep, so leave it open for a task that has to run on time."],
  ] },
  { id: "control", name: "Staying in control", asked: [
    ["Does it send things without asking?", "Not unless you tell it to. A new task stops and asks before it sends, orders or pays. You can switch that off for a task you trust."],
    ["What does the AI see?", <>The parts a task needs, like the web page it is on or the email it is reading. Your files, tasks and results stay on your Mac. More in the <Link href="/privacy">privacy policy</Link>.</>],
    ["What if it gets something wrong?", "Tell it what to change, and it does it that way from then on. It can make mistakes, so look over anything that matters."],
  ] },
  { id: "price", name: "Price", asked: [
    ["How much does it cost?", <><Money>{own.year}</Money> a month with your own AI key, or <Money>{ai.year}</Money> a month with AI included, when you pay yearly. See <Link href="/pricing">pricing</Link>.</>],
    ["What is an AI key?", "It’s a code from an AI company that lets Daytone use their AI. If you’d rather not deal with one, pick Daytone + AI."],
    ["Can you cancel?", "Yes, at any time, on your account page. Your plan then runs to the end of the month or year you have paid for."],
  ] },
  { id: "mac", name: "Your Mac", asked: [
    ["Which Macs does it run on?", "Macs with an Apple chip (M1 or newer), on macOS 13 or later."],
    ["Is there a Windows or iPhone app?", "No. Daytone is only for Mac."],
    ["Is Daytone the same as Daytona?", "No. Daytone is a Mac app for everyday computer tasks. Daytona is a different company that makes tools for programmers."],
  ] },
];

export default function Questions() {
  return (
    <Read wide>
      <div className="asks">
        <div className="asks-side">
          <h1>Questions, answered</h1>
          <nav aria-label="Topics">{GROUPS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.name}</a>)}</nav>
          <p className="small quiet">Something else? <Link className="link" href="/contact">Get in touch</Link></p>
        </div>
        <div className="asks-list">
          {GROUPS.map((g, i) => (
            <div key={g.id} id={g.id} className="asks-group">
              <h2>{g.name}</h2>
              <Folds asked={g.asked} first={i === 0} />
            </div>
          ))}
        </div>
      </div>
    </Read>
  );
}
