import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Daytone keeps on your Mac, what is sent to your AI provider, and what we collect.",
};

export default function Privacy() {
  return (
    <main id="main" className="legal">
      <h1>Privacy policy</h1>
      <p className="updated">Last updated: 29 December 2026</p>

      <p className="intro">Daytone is a Mac app made by <span className="blank">[LEGAL ENTITY NAME]</span> (“we”, “us”). This policy explains what the app and this website do with your information. In short: your tasks and results are kept on your Mac, and the AI is sent only what a task needs.</p>

      <h2>What stays on your Mac</h2>
      <p>The app keeps these things on your Mac:</p>
      <ul>
        <li>your tasks and the instructions you give</li>
        <li>recordings of what you showed it, meaning what you clicked and filled in, never your passwords</li>
        <li>results, including the table of what it has done</li>
        <li>files it makes</li>
        <li>your settings</li>
      </ul>
      <p>We do not keep a copy. When a task runs, the parts it needs are sent to an AI company, as described below.</p>

      <h2>Your AI keys</h2>
      <p>On the plan without AI included, the app uses your own key from an AI provider: Anthropic (Claude), OpenAI or DeepSeek. Your keys are kept encrypted in your Mac keychain. A key is only used to reach the provider it belongs to. We never receive your keys.</p>

      <h2>What is sent to the AI</h2>
      <p>When a task runs, your instructions and the parts of pages, mail and files that the task needs are sent to an AI provider, so it can work out what to do next.</p>
      <ul>
        <li>With your own key, this goes straight from your Mac to the provider you chose.</li>
        <li>With AI included, or with credits, it goes through our servers to Anthropic (Claude) or DeepSeek, depending on which AI the task uses. The task’s name is sent along with it. We pass it on and do not store it, and we do not use it for training.</li>
      </ul>
      <p>For each request paid with credits, we work out how much AI was used and take that from your credits. With your account we keep a total for each day: the credits, their cost, the number of requests and which AI was used. We do not keep what the task was or what it did.</p>
      <p>The AI provider handles what it receives under its own terms and privacy policy. Please read them. We do not control what it does with it.</p>

      <h2>Websites and mail</h2>
      <p>The app has its own browser. When you show it a task or it runs one, it opens the websites the task needs, as any browser would. Those websites see the visit and handle it under their own policies.</p>
      <p>The app fetches website icons from the sites themselves, so it can show them next to a site’s name.</p>
      <p>If you allow it, the app reads mail from the Mail app on your Mac for tasks that need it. Your Mac asks for your permission first. The parts a task needs are sent to the AI, as described above.</p>

      <h2>What we collect</h2>
      <p>The app has no analytics. To run tasks you sign in, and the app checks your plan and credits with our server. What we keep with your account is listed below.</p>
      <p>If you write to us from the Get in touch, Careers or Companies page, we keep what you wrote, with your name and email address, and use it only to reply to you. Resend, an email service, delivers it to us.</p>
      <p>If you apply for a role, we also keep your answers and use them only to decide on your application and reply to you. If you add a CV, it is emailed to us through Resend. We do not keep a copy of the file on our servers, only its name and size. To have your application deleted, <Link href="/contact">get in touch</Link>.</p>
      <p>This website has no analytics and no advertising. The company that hosts it may keep standard server logs, such as the time of a visit and an IP address.</p>

      <h2>Your account</h2>
      <p>You need an account to run tasks. With it we keep:</p>
      <ul>
        <li>your email address</li>
        <li>how you signed in: with Google, or with a link sent to your email</li>
        <li>when the account was made and when you last signed in</li>
        <li>if you sign in with Google, the name and profile picture Google gives us with your address</li>
        <li>what you choose to tell us when you join: what to call you, whether it is for you or for work, and a task you have in mind. You can skip all three</li>
      </ul>
      <p>Sign-in is handled by Google Firebase Authentication, which stores these details for us. There is no password. Sign-in emails are sent through Resend. To keep you signed in, a sign-in token is kept in your browser’s storage for this website, and encrypted on your Mac for the app.</p>
      <p>If you pay for a plan or for credits, the payment is handled by Stripe. We do not see or keep your card details. With your account we keep your plan, your credits, and a record of your payments, of changes to your credits, and of sign-ins and changes you make on the account page.</p>
      <p>You can delete your account at any time on the account page. That cancels any plan at once and removes the account and what is kept with it. Stripe keeps the payment records the law requires. We keep a short record that an account was deleted: when, its plan, the credits left and its Stripe customer number, with no name or email address.</p>

      <h2>Your rights</h2>
      <p>You can ask us for a copy of the personal information we hold about you, and you can ask us to delete it. To do either, <Link href="/contact">get in touch</Link>.</p>
      <p>What the app has saved is on your Mac, and you can delete it there at any time. You can delete your account yourself on the account page.</p>
      <p>Depending on where you live, you may have more rights under your local law, including the right to complain to your data protection authority.</p>

      <h2>Children</h2>
      <p>Daytone is not for anyone under 16. We do not knowingly collect information from children.</p>

      <h2>Changes to this policy</h2>
      <p>We may change this policy. When we do, we will change the date at the top of this page. If a change is important, we will say so clearly on this website.</p>

      <h2>Contact</h2>
      <p><span className="blank">[LEGAL ENTITY NAME]</span><br /><span className="blank">[REGISTERED ADDRESS]</span><br /><Link href="/contact">Get in touch</Link></p>
    </main>
  );
}
