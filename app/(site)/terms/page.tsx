import type { Metadata } from "next";
import Link from "next/link";
import { PLANS, TRIAL } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using Daytone, the Mac app, and this website.",
};

const [own, ai] = PLANS;

export default function Terms() {
  return (
    <main id="main" className="legal">
      <h1>Terms of use</h1>
      <p className="updated">Last updated: 29 December 2026</p>

      <p className="intro">These terms are an agreement between you and <span className="blank">[LEGAL ENTITY NAME]</span> (“we”, “us”). They cover Daytone, our Mac app, and this website. By downloading or using the app, you agree to them. If you do not agree, please do not use the app.</p>

      <h2>What the app does</h2>
      <p>Daytone does tasks for you on your Mac. You describe a task or show it once, and the app does it again in its own browser. It acts on your behalf, on the websites and accounts you choose.</p>

      <h2>Your licence</h2>
      <p>We give you a personal licence to install and use the app on Macs you own or control. The licence is not exclusive and you cannot pass it on to anyone else.</p>
      <p>You may not:</p>
      <ul>
        <li>sell, rent or sublicense the app</li>
        <li>copy or change the app, or try to extract its source code, except where the law allows it</li>
        <li>remove any notices in the app</li>
      </ul>
      <p>We keep all rights that these terms do not give you. Open source parts of the app come under their own licences.</p>

      <h2>What you are responsible for</h2>
      <p>You are responsible for:</p>
      <ul>
        <li>what you ask the app to do, and what happens as a result</li>
        <li>the accounts and websites it acts on. Only use it with accounts that are yours, or that you are allowed to use.</li>
        <li>following the terms of the websites you use it on. Some websites do not allow automated use. It is up to you to check.</li>
        <li>if you use your own AI key, following that provider’s terms and paying what it charges you</li>
        <li>following the law. Do not use the app to send spam, to harass anyone, to get into systems you are not allowed into, or for anything unlawful.</li>
      </ul>

      <h2>Review before you approve</h2>
      <p>The app acts on your behalf. A new task stops and asks before it sends something, such as a message, a form or an order. Read what it shows you before you approve it. When you approve, you are the one sending it.</p>
      <p>If you choose to let a task send without asking, you are responsible for what it sends.</p>
      <p>The app can make mistakes, and so can the AI it relies on. Check its work when the result matters.</p>

      <h2>AI providers</h2>
      <p>With your own key, the app works with the AI provider you choose: Anthropic (Claude), OpenAI or DeepSeek. You use that provider under its terms, and it charges you. With AI included, or with credits, tasks run on Anthropic (Claude) or DeepSeek through our servers. We do not run those AI services and we are not responsible for them.</p>

      <h2>Accounts</h2>
      <p>You need an account, with a plan or credits, to run tasks. You can make one on this website.</p>
      <ul>
        <li>You sign in with Google or with a link sent to your email. Keep that email account secure: anyone who can open it can sign in as you.</li>
        <li>You are responsible for what is done through your account.</li>
        <li>You can delete your account at any time on the account page. That ends your plan at once, and any credits left are lost.</li>
      </ul>

      <h2>Paid plans</h2>
      <p>There are two plans. The prices are the same number in dollars, euros and pounds.</p>
      <ul>
        <li>Daytone, with your own AI key: ${own.billed} a year (${own.year} a month), paid once a year, or ${own.month} a month paid monthly.</li>
        <li>Pro, with 2,000 credits every month: ${ai.billed} a year (${ai.year} a month), paid once a year, or ${ai.month} a month paid monthly.</li>
      </ul>
      <p>How paying works:</p>
      <ul>
        <li>Payments are billed through Stripe. You see the price before you pay.</li>
        <li>A yearly plan starts with a free trial of {TRIAL.days} days, once per person. You give a card at the start. When the trial ends, we charge the card for the year, unless you cancelled before then on the account page. If you cancel during the trial, you pay nothing and can use the plan until the trial ends. If you switch to a dearer plan during the trial, the trial ends and you pay for that plan straight away.</li>
        <li>The trial of Pro comes with {TRIAL.credits} credits in total. The 2,000 credits a month start with your first payment.</li>
        <li>Monthly plans have no free trial.</li>
        <li>A plan renews at the end of each month or year you have paid for, until you cancel.</li>
        <li>You can cancel at any time on the account page. The plan then runs to the end of the month or year you have paid for.</li>
        <li>The credits in a plan are renewed every month. Any left over do not carry over to the next month.</li>
        <li>Credits you buy as a top-up stay on your account until they are used.</li>
        <li>Credits are used up by what your tasks send to and receive from the AI, counted for each request. A run that completes something uses at least 5 credits, and at least 1 credit for each item it completes. A run that completes nothing uses only the AI it needed. Your balance on the account page goes down as they are used.</li>
        <li>If you turn on automatic top-up, we charge your saved card for a top-up each time your credits run low, up to the number of times a month you allow, until you turn it off.</li>
      </ul>
      <p><span className="blank">[REFUNDS: TO BE DECIDED BEFORE LAUNCH]</span></p>

      <h2>Changes to the app</h2>
      <p>We may update the app, change what it does, or stop offering it.</p>

      <h2>No warranty</h2>
      <p>The app is provided “as is” and “as available”. As far as the law allows, we give no warranties of any kind. We do not promise that the app will be free of errors, that it will work on every website, or that it will complete a task correctly.</p>

      <h2>Limit of liability</h2>
      <p>As far as the law allows, we are not liable for indirect or consequential loss, for lost profits or lost data, or for anything the app sends, submits, buys or changes on your behalf.</p>
      <p>As far as the law allows, our total liability to you is limited to the amount you paid us for the app in the 12 months before your claim.</p>
      <p>Nothing in these terms limits liability that cannot be limited by law, or takes away rights you have as a consumer where you live.</p>

      <h2>Ending these terms</h2>
      <p>You can stop at any time by deleting the app. We may end your licence if you break these terms. If that happens, you must stop using the app. The sections on warranty, liability and governing law continue to apply.</p>

      <h2>Changes to these terms</h2>
      <p>We may change these terms. When we do, we will change the date at the top of this page. If you keep using the app after a change, you accept the new terms.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of <span className="blank">[GOVERNING LAW / COUNTRY]</span>.</p>

      <h2>Contact</h2>
      <p><span className="blank">[LEGAL ENTITY NAME]</span><br /><span className="blank">[REGISTERED ADDRESS]</span><br /><Link href="/contact">Get in touch</Link></p>
      <p><Link className="tap" href="/privacy">Read the privacy policy</Link></p>
    </main>
  );
}
