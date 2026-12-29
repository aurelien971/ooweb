import Link from "next/link";

// The blog. Each post has to be useful to someone who never buys the app, and true.
export type Post = { slug: string; title: string; about: string; date: string; day: string; minutes: number; body: React.ReactNode };

export const POSTS: Post[] = [
  {
    slug: "which-task-first", title: "Which boring task should you hand over first?", about: "Four quick checks to find the one that gives you the most time back.",
    date: "2026-12-29", day: "29 December 2026", minutes: 2,
    body: (
      <>
        <p>Start with the job you do most often, not the one you hate most. A small job you do every day adds up faster than a big one you do twice a year.</p>
        <h2>Four checks</h2>
        <ol>
          <li><strong>You do it every week, or more.</strong> If not, just do it yourself.</li>
          <li><strong>You could explain it in a few lines.</strong> If you can tell a friend how, you can tell an app.</li>
          <li><strong>You can see at a glance if it’s right.</strong> A list or a filled basket is easy to check. A long letter is not.</li>
          <li><strong>A mistake is easy to fix.</strong> Leave tax, contracts and big payments for later, or for good.</li>
        </ol>
        <h2>Good ones to start with</h2>
        <ul>
          <li>A <Link href="/use-cases/email-summary">short summary of your inbox</Link></li>
          <li>A <Link href="/use-cases/receipts">table of your receipts</Link></li>
          <li>Prices or facts <Link href="/use-cases/web-research">gathered from a few websites</Link></li>
        </ul>
        <h2>Then leave it alone for a week</h2>
        <p>Watch the first few. Fix what’s off. If it still saves you time after a week, hand over the next one.</p>
      </>
    ),
  },
  {
    slug: "time-really-saved", title: "How much time does automation really save?", about: "The honest sum, with the setting up and the checking counted in.",
    date: "2026-12-29", day: "29 December 2026", minutes: 2,
    body: (
      <>
        <p>Less than most ads say, and still a lot. The trick is to count two things people forget: the time to set it up and the time to check it.</p>
        <h2>The sum</h2>
        <p>Take the minutes a job takes you now. Take away the minutes you spend checking it. Multiply by how often you do it. Then take away the setting up, once.</p>
        <h2>An example</h2>
        <ul>
          <li>A job takes 10 minutes, 5 times a week</li>
          <li>Checking it takes 2 minutes each time</li>
          <li>Setting it up takes 30 minutes, once</li>
        </ul>
        <p>That’s 8 minutes back each time, or 40 minutes a week. The setting up is paid back in the first week. Over a year of 52 weeks, it comes to about 34 hours.</p>
        <h2>When it isn’t worth it</h2>
        <p>If checking takes as long as doing, you save nothing. The same goes for a job you do once a year. Do those by hand and don’t feel bad about it.</p>
      </>
    ),
  },
  {
    slug: "when-you-dont-need-ai", title: "When you don’t need AI to automate something", about: "Your Mac can already do some of it, for free.",
    date: "2026-12-29", day: "29 December 2026", minutes: 2,
    body: (
      <>
        <p>If a job is exactly the same every time, you may not need AI, or us. Your Mac comes with tools that do it for free.</p>
        <h2>Same steps every time</h2>
        <p>Use Shortcuts, which is already on your Mac. It’s good for fixed steps, like making a batch of pictures smaller. You put the steps together once, and it repeats them exactly.</p>
        <h2>Sorting email by who sent it</h2>
        <p>Use rules in the Mail app. A rule can move every email from one address into one folder.</p>
        <h2>When AI helps</h2>
        <p>AI is useful when the job needs a bit of reading or choosing. Is this email urgent? Which of these flats fits? What does this crumpled receipt say? Fixed steps can’t answer those.</p>
        <p>That is the kind of job <Link href="/what-is-daytone">Daytone</Link> is for. For the rest, use what you already have.</p>
      </>
    ),
  },
];

// The newest, for the menu: only what it shows, so the posts themselves are not sent with every page.
export const LATEST = { slug: POSTS[0].slug, title: POSTS[0].title, day: POSTS[0].day };
