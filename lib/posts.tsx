import Link from "next/link";
import type { Part } from "@/components/daytone/article";

// The blog. For people who know AI can do things for them now, and don't know where to start. Each post has to be useful to
// someone who never buys the app, true, and free of other companies' names. Each one has a picture in thumb.tsx.
export type Post = { slug: string; title: string; about: string; date: string; day: string; minutes: number; intro: React.ReactNode; parts: Part[] };

export const POSTS: Post[] = [
  {
    slug: "ai-agents-explained", title: "AI agents, explained without the jargon", about: "What one is, what it can do for you, and what to try first.",
    date: "2026-12-29", day: "29 December 2026", minutes: 2,
    intro: <p>You’ve heard the word everywhere. All it means is an AI that does things, not only one that talks.</p>,
    parts: [
      { name: "The difference", title: "One tells you, one does it", body: (
        <>
          <p>Ask a chatbot about Monday’s meeting, and it tells you how to prepare.</p>
          <p>Ask an agent, and it opens your email, reads the notes from last week, looks at your calendar and writes the plan.</p>
        </>
      ) },
      { name: "The boring part", title: "The boring part is between the apps", body: (
        <>
          <p>Think of what you do before a meeting. You look in your email. Then the calendar. Then the notes. Then that file someone sent. None of it is hard. It’s just all in different places.</p>
          <p>That walking around is what takes your morning, and it’s what an agent on your computer can do for you.</p>
        </>
      ) },
      { name: "The catch", title: "It can still get things wrong", body: (
        <>
          <p>It can miss an email or misread a name. So before you trust one, look for three things:</p>
          <ul>
            <li>It asks before it sends, orders or pays</li>
            <li>You can watch it work, and stop it</li>
            <li>When it’s wrong, you can just tell it</li>
          </ul>
        </>
      ) },
      { name: "What to try", title: "What to try first", body: (
        <>
          <p>Think of something you did this week that had you jumping between three apps. Write it down as if you were asking a kind colleague. That’s your first task.</p>
          <p>No ideas? <Link href="/use-cases">Here are six</Link>.</p>
        </>
      ) },
    ],
  },
  {
    slug: "which-task-first", title: "Which boring task should you hand over first?", about: "Four quick checks to find the one that gives you the most time back.",
    date: "2026-12-29", day: "29 December 2026", minutes: 2,
    intro: <p>Not the one you hate most. The one you do most. A small job you do every day adds up faster than a big one you do twice a year.</p>,
    parts: [
      { name: "Four checks", title: "Four checks", body: (
        <ol>
          <li><strong>You do it every week, or more.</strong> If not, just do it yourself.</li>
          <li><strong>You could explain it to a friend.</strong> If a few lines are enough for them, they’re enough for an app.</li>
          <li><strong>You can see at a glance if it’s right.</strong> A list is easy to check. A long letter is not.</li>
          <li><strong>A mistake is easy to fix.</strong> Leave tax, contracts and big payments for later, or for good.</li>
        </ol>
      ) },
      { name: "Good first ones", title: "Three good first ones", body: (
        <ul>
          <li><Link href="/use-cases/email-summary">What needs you today</Link>, from your email, messages and calendar</li>
          <li><Link href="/use-cases/weekly-meeting">The plan for your weekly meeting</Link></li>
          <li><Link href="/use-cases/receipts">This month’s receipts</Link>, in one table</li>
        </ul>
      ) },
      { name: "Give it a week", title: "Then give it a week", body: <p>Watch the first few. Tell it what’s off. If it still saves you time after a week, hand over the next one.</p> },
    ],
  },
  {
    slug: "if-it-gets-it-wrong", title: "What if it gets it wrong?", about: "The right thing to ask before you hand anything over.",
    date: "2026-12-29", day: "29 December 2026", minutes: 2,
    intro: <p>It will, sometimes. So does everyone you’ve ever worked with. What matters is what a mistake costs you, and you get to decide that.</p>,
    parts: [
      { name: "Let it prepare", title: "Let it prepare, and you press send", body: (
        <>
          <p>A wrong email you haven’t sent costs you nothing. Let it write the email, fill the basket or complete the form, then stop.</p>
          <p>You read it, you say yes. That one habit takes away most of the worry.</p>
        </>
      ) },
      { name: "Check the first few", title: "Check the first few closely", body: <p>Do one while you watch, then three. If they’re right, look at one now and then. If they aren’t, you’ve lost a minute, not a morning.</p> },
      { name: "Say it once", title: "Say what’s wrong, once", body: <p>“Leave out the newsletters.” “Dates go day first.” You’d say it to a new colleague on their first day. It’s the same here, and it should remember.</p> },
      { name: "Keep these", title: "Keep these for yourself", body: (
        <ul>
          <li>Your bank, and anything you can’t undo</li>
          <li>Contracts and tax returns</li>
          <li>The answer to someone who is upset</li>
        </ul>
      ) },
    ],
  },
  {
    slug: "time-really-saved", title: "34 hours a year, from one small job", about: "How much time you really get back, with the setting up and the checking counted in.",
    date: "2026-12-29", day: "29 December 2026", minutes: 2,
    intro: <p>That’s most of a working week, from a job that takes ten minutes. Here is the sum, with the two things people forget to count.</p>,
    parts: [
      { name: "The job", title: "Ten minutes, five times a week", body: (
        <ul>
          <li>It takes you 10 minutes, 5 times a week</li>
          <li>Checking it takes 2 minutes each time</li>
          <li>Setting it up takes 30 minutes, once</li>
        </ul>
      ) },
      { name: "The sum", title: "What you get back", body: <p>Eight minutes each time. Forty minutes a week. The setting up is paid back in the first week, and after a year you have about 34 hours.</p> },
      { name: "Your own", title: "Try it with yours", body: <p>Take the minutes it takes you now. Take away the minutes you’d spend checking. Multiply by how often you do it. If the answer is small, pick another job.</p> },
      { name: "Not worth it", title: "When it isn’t worth it", body: <p>If checking takes as long as doing, you save nothing. The same goes for a job you do once a year. Do those by hand, and don’t feel bad about it.</p> },
    ],
  },
];

// The newest, for the menu: only what it shows, so the posts themselves are not sent with every page.
export const LATEST = { slug: POSTS[0].slug, title: POSTS[0].title, day: POSTS[0].day };
