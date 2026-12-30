import type { Metadata } from "next";
import { Folds, type Asked } from "@/components/daytone/folds";
import { Money } from "@/components/daytone/money";
import { Outcomes } from "@/components/daytone/outcomes";
import { Prices } from "@/components/daytone/prices";
import { Read } from "@/components/daytone/read";
import { PLANS, TRIAL } from "@/lib/plans";

const [own, ai] = PLANS;

export const metadata: Metadata = {
  title: "Daytone pricing: two plans, and what a credit is",
  description: `Daytone is $${own.year} a month with your own AI key, or $${ai.year} a month with AI included, paid yearly, with ${TRIAL.days} days free. What an AI key is, what a credit is and how to cancel.`,
};

const ASKED: Asked[] = [
  ["Which one should you pick?", "Pick Pro if you just want it to work. There is nothing else to set up. Pick Simple if you already have an AI key, or don’t mind getting one."],
  ["Can you try it first?", <>Yes. A yearly plan starts with {TRIAL.days} free days, once per person. Pro comes with {TRIAL.credits} credits for those days, enough for a few small tasks. You add a card at the start. Cancel before the {TRIAL.days} days end and you pay nothing. If you keep it, you pay for the year then.</>],
  ["What is an AI key?", "It’s a code from an AI company that lets Daytone use their AI. It can come from Anthropic (Claude), OpenAI or DeepSeek. You pay that company for the AI you use, on top of your plan."],
  ["What is a credit?", "Credits pay for the AI. One credit is worth one cent, or one penny in pounds. Each step of a task uses a little, so a long task uses more than a short one. A run that gets something done uses at least 5, and at least 1 for each thing it does. If there was nothing to do, you only pay for the AI it took to check."],
  ["What if you run out?", <>Tasks wait until you add more. <Money>25</Money> buys 2,500 extra credits, and those stay until you use them. The credits in your plan start fresh each month and don’t carry over.</>],
  ["Can you cancel?", "Yes, at any time, on your account page. Your plan then runs to the end of the month or year you have paid for."],
];

export default function Pricing() {
  return (
    <Read wide title="Two simple prices">
      <div className="prices"><Prices /></div>
      <Outcomes />
      <div className="asks">
        <div className="asks-group">
          <h2>Good to know</h2>
          <Folds asked={ASKED} />
        </div>
      </div>
    </Read>
  );
}
