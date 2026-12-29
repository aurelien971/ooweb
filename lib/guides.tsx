import Link from "next/link";

// Short how-to pages (/guides/...). Every step and every name in **bold** was read in the app's own code on the day in
// CHECKED. When the app changes, change the words here too.
export const CHECKED = "2026-12-29";

export type Guide = { slug: string; title: string; line: string; about: string; body: React.ReactNode };

export const GUIDES: Guide[] = [
  {
    slug: "first-task", title: "Set up your first task", line: "From download to done",
    about: "How to set up your first automated task on a Mac with Daytone: download it, describe the task, watch one go, then let it run.",
    body: (
      <>
        <p>Pick a small job you already know well. It’s easier to see if it went right.</p>
        <ol>
          <li><strong>Get Daytone.</strong> <a href="/downloads/daytone.dmg">Download it</a>, open the file and drag Daytone into Applications. You need a Mac with an Apple chip and macOS 13 or later.</li>
          <li><strong>Sign in.</strong> Open Daytone and press Continue with Google. It opens your browser, then brings you back.</li>
          <li><strong>Say what you want done.</strong> One or two sentences are enough. The first time, it asks you to pick a <Link href="/pricing">plan</Link>.</li>
          <li><strong>Answer its questions.</strong> It only asks what it can’t guess, like what to skip.</li>
          <li><strong>Try one item while you watch.</strong> If something’s off, tell it what to change.</li>
          <li><strong>Let it carry on.</strong> Press Run now when you like, or give it a time.</li>
        </ol>
        <h2>What to write</h2>
        <p>Say where, what and when to stop. For example:</p>
        <ul>
          <li>Each morning, read my new email and list the ones that need an answer.</li>
          <li>Go through my receipts folder and make a table with the shop, the date and the total.</li>
          <li>Put my usual shop in the basket. Stop before paying.</li>
        </ul>
      </>
    ),
  },
  {
    slug: "show-it-once", title: "Show it a task once", line: "When showing is easier than explaining",
    about: "How to automate a task on your Mac by showing it once: record yourself doing one item, say why, and Daytone works out the steps.",
    body: (
      <>
        <p>Some jobs are hard to put in words. Do one item yourself while Daytone watches.</p>
        <ol>
          <li>Go to where the work starts. If you need to sign in, do it now. That part isn’t recorded.</li>
          <li>Press <strong>Start recording</strong>.</li>
          <li>Do one item, from start to finish. Say out loud why you do each thing, or type it.</li>
          <li>Press <strong>Finish recording</strong>.</li>
          <li>Read what it understood, and tell it what to change.</li>
        </ol>
        <h2>Work in other Mac apps</h2>
        <p>Daytone records its own browser. If part of the job is in Finder, a spreadsheet or Mail, switch on <strong>Also watch other apps</strong> before you start. Your Mac will ask you to allow it.</p>
        <h2>What it doesn’t keep</h2>
        <p>Passwords are never recorded. If you type one, it only notes that a password was typed.</p>
        <h2>The why matters most</h2>
        <p>“I skip this one because it’s over budget” teaches it more than the click does. The next item will be different, and the reason still works.</p>
      </>
    ),
  },
  {
    slug: "works-with", title: "What Daytone works with", line: "Websites, apps, files and AI",
    about: "The websites, Mac apps, files and AI models Daytone works with, what it can’t do, and which Macs can run it.",
    body: (
      <>
        <ul>
          <li><strong>Websites.</strong> It uses its own browser, and you sign in there once. Some sites don’t allow automated use, so check first.</li>
          <li><strong>Email.</strong> The Mail app on your Mac.</li>
          <li><strong>Other Mac apps.</strong> It can use their windows, once you allow it in System Settings.</li>
          <li><strong>Files it can read.</strong> Photos, scans, receipts, PDFs and Word files, in the folders you allow.</li>
          <li><strong>AI.</strong> Claude, ChatGPT or DeepSeek with your own key. With AI included, Claude or DeepSeek.</li>
          <li><strong>Macs.</strong> Any Mac with an Apple chip, M1 or newer, on macOS 13 or later.</li>
        </ul>
        <h2>What it doesn’t do</h2>
        <ul>
          <li>Run on Windows, iPhone or older Intel Macs</li>
          <li>Work while your Mac is off or asleep</li>
          <li>Move, change or delete your files</li>
          <li>Watch a video that only plays on a website</li>
        </ul>
      </>
    ),
  },
  {
    slug: "if-it-goes-wrong", title: "If a task goes wrong", line: "What to check first",
    about: "A Daytone task didn’t start, stopped early or did the wrong thing? What each message means, and what to do about it.",
    body: (
      <>
        <h2>It did the wrong thing</h2>
        <p>Press Stop. Then tell it what to change, in your own words, and try one item while you watch.</p>
        <h2>It didn’t start</h2>
        <ul>
          <li><strong>You’re out of credits.</strong> Add more in Settings, under Account and plan.</li>
          <li><strong>There’s no key yet.</strong> The task is set to an AI you haven’t added. Add its key in Settings, under AI and keys, or pick another AI.</li>
          <li><strong>Another run is using Mac apps.</strong> Only one can have the mouse and keyboard. Yours can start when that one ends.</li>
        </ul>
        <h2>It missed its time</h2>
        <p>Your Mac has to be on and awake, with Daytone open. If a time was missed, Daytone does that run once when it’s back. Closing the lid puts most Macs to sleep.</p>
        <h2>It can’t see or click in an app</h2>
        <p>Open System Settings, then Privacy and Security, then Accessibility. Switch Daytone off and on again, then press Run now. If it can’t see pictures, do the same under Screen Recording.</p>
        <h2>Still stuck?</h2>
        <p><Link href="/contact">Tell us what happened</Link>, and what you hoped it would do.</p>
      </>
    ),
  },
  {
    slug: "automate-your-mac-with-ai", title: "How to automate your Mac with AI", line: "What it’s good at, and what it isn’t",
    about: "What AI can do on a Mac today, which jobs to give it, which to keep, and how to start safely with one small task.",
    body: (
      <>
        <p>An AI tool can look at a page, decide what to do and press the buttons, like you would. Older tools repeat fixed steps. Both are useful.</p>
        <h2>Good jobs to give it</h2>
        <ul>
          <li>You do it often, and it’s dull</li>
          <li>Each one is a little different, so fixed steps would break</li>
          <li>You can see quickly if it went right</li>
        </ul>
        <h2>Jobs to keep</h2>
        <ul>
          <li>A mistake would cost a lot, or can’t be undone</li>
          <li>It’s always exactly the same. A <Link href="/compare">simpler tool</Link> is faster and cheaper</li>
          <li>You only do it once a year</li>
        </ul>
        <h2>Start safely</h2>
        <ol>
          <li>Choose one small job.</li>
          <li>Let it do one item while you watch.</li>
          <li>Keep it asking before it sends, orders or pays.</li>
          <li>Check the first few, then let it run.</li>
        </ol>
        <p>That’s how Daytone works. See how to <Link href="/guides/first-task">set up your first task</Link>.</p>
      </>
    ),
  },
];
