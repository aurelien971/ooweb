import Link from "next/link";
import type { Part } from "@/components/daytone/article";
import { Say } from "@/components/daytone/say";
import type { Thin } from "@/components/daytone/thin";

// Short how-to pages (/guides/...), for someone who has never automated anything. Every step and every name in **bold** was
// read in the app's own code on the day in CHECKED. When the app changes, change the words here too. No other tools by name.
export const CHECKED = "2026-12-29";
export const GROUPS = ["Start here", "Do a real job", "When you need it"] as const;

export type Guide = {
  slug: string; title: string; line: string; about: string; group: (typeof GROUPS)[number]; icon: Thin; hue: number;
  shot?: string; // the use case that plays at the top, on the MacBook
  intro?: React.ReactNode; parts: Part[];
};

const steps = (items: [what: string, more: React.ReactNode][]) => (
  <ol className="how">{items.map(([what, more], i) => <li key={what}><span aria-hidden="true">{i + 1}</span><div><h3>{what}</h3><p>{more}</p></div></li>)}</ol>
);

export const GUIDES: Guide[] = [
  {
    slug: "automate-your-mac-with-ai", title: "How to automate your Mac with AI", line: "Never done it? Begin with this one",
    about: "What AI can do on a Mac today, which jobs to give it, which to keep, and how to start safely with one small task.",
    group: "Start here", icon: "eye", hue: 9,
    intro: <p>AI can now use your Mac the way you do: open your email, read a page, fill in a form. You don’t build anything. You say what you want done.</p>,
    parts: [
      { name: "What to give it", title: "Good jobs to give it", body: (
        <ul>
          <li>You do it often, and it’s dull</li>
          <li>It has you going from app to app</li>
          <li>You can see quickly if it went right</li>
        </ul>
      ) },
      { name: "What to keep", title: "Jobs to keep", body: (
        <ul>
          <li>A mistake would cost a lot, or can’t be undone</li>
          <li>You only do it once a year</li>
          <li>It needs you, like a hard talk with a customer</li>
        </ul>
      ) },
      { name: "Start safely", title: "Start safely", body: steps([
        ["Choose one small job", "Something you did this week, and will do again next week."],
        ["Let it do one while you watch", "You can press Stop at any time."],
        ["Keep it asking", "It stops before it sends, orders or pays, until you tell it not to."],
        ["Check the first few", "Then let it run."],
      ]) },
      { name: "Your turn", title: "Your turn", body: <p>Ready? <Link href="/guides/first-task">Set up your first task</Link>. Not sure what to pick? <Link href="/use-cases">Here are six ideas</Link>.</p> },
    ],
  },
  {
    slug: "first-task", title: "Set up your first task", line: "From download to done",
    about: "How to set up your first automated task on a Mac with Daytone: download it, describe the task, watch one go, then let it run.",
    group: "Start here", icon: "yes", hue: 2, shot: "email-summary",
    intro: <p>Pick a small job you already know well. It’s easier to see if it went right.</p>,
    parts: [
      { name: "Get ready", title: "Get ready", body: steps([
        ["Get Daytone", <><a href="/downloads/daytone.dmg">Download it</a>, open the file and drag Daytone into Applications. You need a Mac with an Apple chip and macOS 13 or later.</>],
        ["Sign in", <>Open Daytone and press <strong>Continue with Google</strong>. It opens your browser, then brings you back.</>],
      ]) },
      { name: "Say it", title: "Say what you want done", body: (
        <>
          <p>One or two sentences, in your own words. The first time, it asks you to pick a <Link href="/pricing">plan</Link>. Here is a good one to start with:</p>
          <Say>Each morning at 8, read my new email and list the ones that need an answer from me.</Say>
        </>
      ) },
      { name: "Watch one", title: "Watch it do one", body: steps([
        ["Answer its questions", "It only asks what it can’t guess, like what to skip."],
        ["Try one item", "It works in front of you. If something’s off, tell it what to change."],
      ]) },
      { name: "Let it run", title: "Let it carry on", body: <p>Press <strong>Run now</strong> when you like, or give it a time. Your Mac has to be on, with Daytone open.</p> },
    ],
  },
  {
    slug: "what-to-say", title: "What to say to get what you want", line: "Sentences you can copy",
    about: "How to describe a task to an AI on your Mac so it does what you meant, with sentences you can copy.",
    group: "Start here", icon: "chat", hue: 10,
    intro: <p>Talk to it like a new colleague: kind, clever, and on their first day. Four small things make all the difference.</p>,
    parts: [
      { name: "Where", title: "Say where to look", body: <><p>It can’t guess which folder or which chat you mean.</p><Say>Look in my Receipts folder and in my email.</Say></> },
      { name: "What", title: "Say what you want back", body: <><p>A list, a table, one page. If you have an old one you like, give it that and ask for the same.</p><Say>Put them in a table with the shop, the date and the total.</Say></> },
      { name: "Leave out", title: "Say what to leave out", body: <><p>This is the one people forget.</p><Say>Skip newsletters, and anything I have already answered.</Say></> },
      { name: "When to stop", title: "Say when to stop", body: <><p>It asks before it sends, orders or pays. You can make it stop sooner too.</p><Say>Fill the basket, then stop and show me.</Say></> },
      { name: "All together", title: "All together", body: <Say>Every Monday at 8, read last week’s emails about the shop and my notes. Write one page: what is late, what to decide, who to call. Leave out anything already done.</Say> },
    ],
  },
  {
    slug: "prepare-a-meeting", title: "Walk into your meeting prepared", line: "Emails, notes and transcript in one plan",
    about: "How to have your weekly meeting prepared for you on a Mac: every email, the last transcript, the calendar and your notes, turned into one plan.",
    group: "Do a real job", icon: "calendar", hue: 9, shot: "weekly-meeting",
    intro: <p>Everything you need for Monday is already on your Mac. It’s just in five places. Here is how to get it on one page.</p>,
    parts: [
      { name: "Gather", title: "Put it within reach", body: (
        <ul>
          <li><strong>Emails.</strong> Your account has to be in the Mail app on your Mac.</li>
          <li><strong>Transcripts.</strong> Save them in one folder, or tell it which website they’re on.</li>
          <li><strong>Calendar and notes.</strong> Let it use those apps when it asks.</li>
          <li><strong>A plan you like.</strong> An old one is perfect. It copies the format.</li>
        </ul>
      ) },
      { name: "Say it", title: "What to say", body: <Say>Every Monday at 8, prepare my team meeting. Read the emails about it since last Monday, the last transcript, my calendar and my notes. Write the plan like the one I gave you: what to decide, what was promised, what to ask. Say where each thing came from.</Say> },
      { name: "The first one", title: "Read the first one closely", body: <p>Look for something it missed, and tell it. “Tom’s emails always matter.” “Leave out anything about parking.” Next Monday it already knows.</p> },
      { name: "Good to know", title: "Good to know", body: (
        <ul>
          <li>It doesn’t join the call. It reads the transcript afterwards.</li>
          <li>It reads the words in an email, not the files attached to it. Save those to the folder.</li>
          <li>The AI sees what it reads for you. Check that’s allowed where you work.</li>
        </ul>
      ) },
    ],
  },
  {
    slug: "receipts-to-spreadsheet", title: "Turn a pile of receipts into one table", line: "Ready for the accountant",
    about: "How to turn a folder of receipts into a spreadsheet on a Mac: what to gather, what to say, and what to check before you send it.",
    group: "Do a real job", icon: "receipt", hue: 1, shot: "receipts",
    intro: <p>Photos, scans and PDFs are all fine, crumpled ones too. You need one folder and one sentence.</p>,
    parts: [
      { name: "One folder", title: "Put them in one folder", body: <p>Photos from your phone can go straight in. If a receipt came attached to an email, save it there too.</p> },
      { name: "Say it", title: "What to say", body: <Say>Read the receipts in this folder. List the shop, the date, the total and the tax. Mark the ones you’re not sure about.</Say> },
      { name: "What you get", title: "What you get", body: (
        <>
          <p>A crumpled bit of paper that says “Paper &amp; Pens, 09/03/26, total 12.75, of which tax 2.13” becomes one line:</p>
          <table>
            <thead><tr><th scope="col">Shop</th><th scope="col">Date</th><th scope="col">Total</th><th scope="col">Tax</th></tr></thead>
            <tbody><tr><td>Paper &amp; Pens</td><td>9 March 2026</td><td>12.75</td><td>2.13</td></tr></tbody>
          </table>
          <p>Save the table as an Excel or CSV file. Both open in Numbers.</p>
        </>
      ) },
      { name: "Check", title: "Check before you send it", body: (
        <ul>
          <li><strong>Dates like 09/03.</strong> Say if you put the day or the month first.</li>
          <li><strong>Faded ones.</strong> Look at those it marked.</li>
          <li><strong>The totals.</strong> Add up a few yourself.</li>
        </ul>
      ) },
    ],
  },
  {
    slug: "websites-to-spreadsheet", title: "Turn twenty tabs into one table", line: "Prices and facts, side by side",
    about: "How to collect prices, addresses or opening hours from several websites into one spreadsheet on a Mac, and how to know the facts are right.",
    group: "Do a real job", icon: "globe", hue: 4,
    intro: <p>Looking for a hotel, a school or a supplier? You open tab after tab, then forget which was which. Let it do the opening and the writing down.</p>,
    parts: [
      { name: "Say it", title: "What to say", body: <Say>Look at these five hotel websites. List the name, the price for two nights in May, whether breakfast is included, and the link. If you can’t find something, leave it empty.</Say> },
      { name: "Why it works", title: "Why that works", body: (
        <ul>
          <li><strong>It names what you want.</strong> “Name, price, breakfast, link” beats “find me information”.</li>
          <li><strong>It asks for the link.</strong> You can check any fact in one press.</li>
          <li><strong>It says “leave it empty”.</strong> So it doesn’t guess.</li>
        </ul>
      ) },
      { name: "Good to know", title: "Good to know", body: (
        <ul>
          <li>Check the first three lines before it does the rest.</li>
          <li>Prices change, so open the page before you buy.</li>
          <li>Some websites don’t allow automated use. Check their terms first.</li>
        </ul>
      ) },
    ],
  },
  {
    slug: "small-business-admin", title: "Run a small business? Hand these over first", line: "Five jobs to give, three to keep",
    about: "Five small business admin jobs you can hand to an app on your Mac, what to say for each one, and three you should keep doing yourself.",
    group: "Do a real job", icon: "bag", hue: 3,
    intro: <p>You didn’t start a business to do the admin. Here are five sentences that take some of it away. Copy one and try it.</p>,
    parts: [
      { name: "Customers", title: "Know who is waiting", body: <Say>Each morning, list the customers who wrote and need an answer today, the longest wait first.</Say> },
      { name: "Follow-ups", title: "Keep your promises", body: <Say>Each evening, read today’s call notes and write the follow-up emails. Show me before you send.</Say> },
      { name: "Receipts", title: "Keep the accountant happy", body: <Say>On the last day of the month, put this month’s receipts in one table.</Say> },
      { name: "Suppliers", title: "Watch your suppliers’ prices", body: <Say>Each Monday, check these four websites and tell me which prices changed.</Say> },
      { name: "Meetings", title: "Come prepared", body: <Say>Before each customer meeting, read our emails and my notes, and write me half a page.</Say> },
      { name: "Keep these", title: "Three to keep", body: (
        <>
          <ul>
            <li>Paying people, and anything to do with your bank</li>
            <li>Tax returns and contracts</li>
            <li>Answers to an unhappy customer</li>
          </ul>
          <p>The AI sees what it reads for you. Check you’re allowed to use a tool like this with your customers’ details.</p>
        </>
      ) },
    ],
  },
  {
    slug: "show-it-once", title: "Show it a task once", line: "When showing is easier than explaining",
    about: "How to automate a task on your Mac by showing it once: record yourself doing one item, say why, and Daytone works out the steps.",
    group: "When you need it", icon: "eye", hue: 9,
    intro: <p>Some jobs are hard to put in words. Do one yourself while Daytone watches, and talk it through as you go.</p>,
    parts: [
      { name: "Show it", title: "Show it", body: steps([
        ["Go to where the work starts", "If you need to sign in, do it now. That part isn’t recorded."],
        ["Press Start recording", "Then do one item, from start to finish."],
        ["Say why as you go", "Out loud, or type it."],
        ["Press Finish recording", "Read what it understood, and tell it what to change."],
      ]) },
      { name: "The why", title: "The why matters most", body: <p>“I skip this one because it’s over budget” teaches it more than the click does. The next item will be different, and the reason still works.</p> },
      { name: "Other apps", title: "If it goes through other apps", body: <p>Daytone records its own browser. If part of the job is in your files, a spreadsheet or Mail, switch on <strong>Also watch other apps</strong> before you start. Your Mac will ask you to allow it.</p> },
      { name: "Passwords", title: "Your passwords", body: <p>They are never recorded. If you type one, it only notes that a password was typed.</p> },
    ],
  },
  {
    slug: "works-with", title: "What Daytone works with", line: "Your apps, websites and files",
    about: "The websites, Mac apps and files Daytone works with, what it can’t do, and which Macs can run it.",
    group: "When you need it", icon: "loop", hue: 2,
    intro: <p>If you can open it on your Mac, there’s a good chance Daytone can use it.</p>,
    parts: [
      { name: "What it uses", title: "What it can use", body: (
        <ul>
          <li><strong>Websites.</strong> In its own browser. You sign in there once. Some sites don’t allow automated use, so check first.</li>
          <li><strong>Email.</strong> Every account in the Mail app on your Mac.</li>
          <li><strong>Your other apps.</strong> Calendar, notes, chats and more, once you allow it.</li>
          <li><strong>Your files.</strong> Photos, scans, receipts, PDFs and Word files, in the folders you allow.</li>
        </ul>
      ) },
      { name: "What you get", title: "What it can give you", body: <p>A list, a table, a document, slides or an email ready to send. Save documents as PDF or Word, and tables for Excel or Numbers.</p> },
      { name: "What it can’t do", title: "What it can’t do", body: (
        <ul>
          <li>Work while your Mac is off or asleep</li>
          <li>Move, change or delete your files</li>
          <li>Open files attached to an email</li>
          <li>Join a call, or watch a video that only plays on a website</li>
        </ul>
      ) },
      { name: "Your Mac", title: "Your Mac", body: <p>Any Mac with an Apple chip, M1 or newer, on macOS 13 or later. Not sure? Press the apple at the top left of your screen, then About This Mac.</p> },
    ],
  },
  {
    slug: "if-it-goes-wrong", title: "If a task goes wrong", line: "What to check first",
    about: "A Daytone task didn’t start, stopped early or did the wrong thing? What each message means, and what to do about it.",
    group: "When you need it", icon: "ask", hue: 4,
    intro: <p>Nothing is broken for good. Find what happened below.</p>,
    parts: [
      { name: "Wrong thing", title: "It did the wrong thing", body: <p>Press <strong>Stop</strong>. Tell it what to change, in your own words, then try one item while you watch.</p> },
      { name: "Didn’t start", title: "It didn’t start", body: (
        <ul>
          <li><strong>You’re out of credits.</strong> Add more in Settings, under Account and plan.</li>
          <li><strong>There’s no key yet.</strong> This is only for the Simple plan. Add your AI key in Settings, under AI and keys.</li>
          <li><strong>Another task is using your apps.</strong> Only one can have the mouse and keyboard. Yours can start when that one ends.</li>
        </ul>
      ) },
      { name: "Missed its time", title: "It missed its time", body: <p>Your Mac has to be on and awake, with Daytone open. If a time was missed, it does that run once when it’s back. Closing the lid puts most Macs to sleep.</p> },
      { name: "Can’t see an app", title: "It can’t see or click in an app", body: <p>Open System Settings, then Privacy and Security, then Accessibility. Switch Daytone off and on again, then press <strong>Run now</strong>. If it can’t see pictures, do the same under Screen Recording.</p> },
      { name: "Still stuck", title: "Still stuck?", body: <p><Link href="/contact">Tell us what happened</Link>, and what you hoped it would do.</p> },
    ],
  },
];
