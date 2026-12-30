import { CASES } from "@/lib/cases";
import { GUIDES } from "@/lib/guides";
import { PLANS, TRIAL } from "@/lib/plans";
import { POSTS } from "@/lib/posts";
import { SITE, WHAT } from "@/lib/site";

// A plain summary for AI assistants that look for one (llmstxt.org). Google says it ignores this file.
const [own, ai] = PLANS;
const TEXT = `# Daytone

> ${WHAT}

Daytone (${SITE.replace("https://www.", "")}) is for people who want boring computer work done, not for programmers. It is not related to Daytona (daytona.io), which makes infrastructure for developers.

## Facts

- Runs on: Macs with Apple silicon (M1 or newer), macOS 13 or later. In beta.
- What it works with: websites, email, files, forms and lists.
- Examples: prepare the weekly meeting from emails, transcripts and the calendar, write follow-ups after calls, collect a month of receipts, plan a group trip.
- How a task is made: describe it in your own words, or show it once. Daytone asks about anything it is not sure of.
- When it runs: when you press Run, or on a schedule.
- Control: it asks before it sends, orders or pays, until you turn that off for a task.
- Privacy: your files, tasks and results stay on your Mac. The AI provider sees the parts a task needs.

## Prices

The number is the same in US dollars, euros and pounds. Both plans have unlimited tasks.

- Simple: $${own.year} a month paid yearly ($${own.billed} a year), or $${own.month} paid monthly. AI is not included: you use your own AI key and pay that provider for what you use.
- Pro: $${ai.year} a month paid yearly ($${ai.billed} a year), or $${ai.month} paid monthly. AI is included, with 2,000 credits a month. A run that gets something done uses at least 5 credits, and at least 1 for each thing it does.
- Free trial: the first ${TRIAL.days} days of a yearly plan are free, once per person. A card is needed. The Pro trial has ${TRIAL.credits} credits. The year is charged when the trial ends, unless you cancel before. Monthly plans have no trial.

## Pages

- [Home](${SITE}/): what it does, a demonstration and prices
- [What is Daytone?](${SITE}/what-is-daytone): how it works, what it works with and what it can’t do
- [Pricing](${SITE}/pricing): both plans, AI keys and credits
- [Questions](${SITE}/questions): short answers
- [Careers](${SITE}/careers): open roles, with the pay for each one
- [Get in touch](${SITE}/contact)
- [Companies](${SITE}/enterprise): for teams
- [Privacy](${SITE}/privacy)
- [Terms](${SITE}/terms)

## Use cases

${CASES.map((c) => `- [${c.name}](${SITE}/use-cases/${c.slug}): ${c.about}`).join("\n")}

## Guides

${GUIDES.map((g) => `- [${g.title}](${SITE}/guides/${g.slug}): ${g.about}`).join("\n")}

## More

- [How we measure](${SITE}/how-we-measure): what a task costs in credits, and how that was counted
- [What’s new](${SITE}/changelog): every version and its date
- [Press](${SITE}/press): facts, logo and icon

## Blog

${POSTS.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.about}`).join("\n")}
`;

export function GET() {
  return new Response(TEXT, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
