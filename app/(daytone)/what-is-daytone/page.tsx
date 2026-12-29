import type { Metadata } from "next";
import Link from "next/link";
import { Folds, type Asked } from "@/components/daytone/folds";
import { Read } from "@/components/daytone/read";
import { WHAT } from "@/lib/site";

export const metadata: Metadata = {
  title: "What is Daytone? The Mac app that does boring tasks for you",
  description: "What Daytone does, how it works in four steps, what it works with, what it can’t do and what you need to use it.",
};

const STEPS = [
  ["Tell it", "Write the task in your own words, or show it once in Daytone’s own browser."],
  ["Answer its questions", "It asks what it can’t guess, like what to skip or how many to do."],
  ["Watch the first one", "It works on your Mac in front of you. It stops and asks before it sends, orders or pays."],
  ["Let it carry on", "Start it when you like, or give it a time. Once you trust a task, you can let it send without asking."],
];

const ASKED: Asked[] = [
  ["What does it work with?", "Websites, your Mac’s Mail app and other apps on your Mac. It can read photos, scans, receipts, PDFs and Word files."],
  ["How is it different?", "Many automation tools ask you to build each step yourself. With Daytone, you say what you want done. It works out the steps, and you can change them by telling it."],
  ["What stays on your Mac?", <>Your files, your tasks and your results. To do its work, the AI sees the parts a task needs, like the email it is summing up. More in the <Link href="/privacy">privacy policy</Link>.</>],
  ["What do you need?", <>A Mac with an Apple chip (M1 or newer), macOS 13 or later, the internet, and a <Link href="/pricing">plan</Link>. Daytone is in beta.</>],
];

export default function WhatIsDaytone() {
  return (
    <Read wide title="What is Daytone?" lead={WHAT}>
      <ol className="steps">
        {STEPS.map(([name, line], n) => <li key={name} className="glass" style={{ "--hue": `var(--day-${[9, 7, 4, 2][n]})` } as React.CSSProperties}><span aria-hidden="true">{n + 1}</span><h2>{name}</h2><p className="quiet">{line}</p></li>)}
      </ol>
      <div className="pair later">
        <div>
          <h2>What you can ask it to do</h2>
          <ul>
            <li>Sum up your email each morning</li>
            <li>Turn a pile of receipts into a list</li>
            <li>Fill in the same form again and again</li>
            <li>Do the weekly food shop</li>
            <li>Gather facts from websites into a table</li>
          </ul>
        </div>
        <div>
          <h2>What it can’t do</h2>
          <ul>
            <li>Work while your Mac is off or asleep, or while Daytone is closed</li>
            <li>Move, change or delete the files in your folders</li>
            <li>Watch a video that only plays on a website</li>
            <li>Work on every website. Some don’t allow automated use, so check first</li>
            <li>Get everything right. It can make mistakes, so look over anything that matters</li>
          </ul>
        </div>
      </div>
      <div className="asks later">
        <h2>Good to know</h2>
        <div><Folds asked={ASKED} /></div>
      </div>
    </Read>
  );
}
