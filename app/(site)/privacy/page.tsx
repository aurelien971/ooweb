import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Daytone keeps on your Mac, what is sent to your AI provider, and what we collect.",
};

export default function Privacy() {
  return (
    <main id="main" className="legal">
      <h1>Privacy policy</h1>
      <p className="updated">Last updated: 2 December 2026</p>

      <p className="intro">Daytone is a Mac app made by <span className="blank">[LEGAL ENTITY NAME]</span> (“we”, “us”). This policy explains what the app and this website do with your information. In short: your work stays on your Mac, and we do not collect it.</p>

      <h2>What stays on your Mac</h2>
      <p>The app keeps these things on your Mac and nowhere else:</p>
      <ul>
        <li>your tasks and the instructions you give</li>
        <li>recordings of what you showed it, meaning what you clicked and filled in, never your passwords</li>
        <li>results, including the table of what it has done</li>
        <li>files it makes</li>
        <li>your settings</li>
      </ul>
      <p>None of this is sent to us. We cannot see it.</p>

      <h2>Your AI keys</h2>
      <p>To run tasks, the app uses your own key from an AI provider: Anthropic (Claude), OpenAI or DeepSeek. Your keys are kept encrypted in your Mac keychain. A key is only used to reach the provider it belongs to. We never receive your keys.</p>

      <h2>What is sent to your AI provider</h2>
      <p>When a task runs, the parts of pages and files that the task needs are sent to the AI provider you chose, so it can work out what to do next. This is sent from your Mac, under your own key.</p>
      <p>Your provider handles that content under its own terms and privacy policy, which apply to your key. Please read them. We do not control what your provider does with it.</p>

      <h2>Websites and mail</h2>
      <p>The app has its own browser. When you show it a task or it runs one, it opens the websites the task needs, as any browser would. Those websites see the visit and handle it under their own policies.</p>
      <p>The app fetches website icons from the sites themselves, so it can show them next to a site’s name.</p>
      <p>If you allow it, the app reads mail from the Mail app on your Mac for tasks that need it. Your Mac asks for your permission first. The parts a task needs are sent to your AI provider, as described above.</p>

      <h2>What we collect</h2>
      <p>From the app, nothing. It has no analytics, and it works without an account. We do not know who uses it or what they use it for.</p>
      <p>If you write to us from the Companies page, we keep what you wrote and use it only to reply to you.</p>
      <p>This website has no analytics and no advertising. The company that hosts it may keep standard server logs, such as the time of a visit and an IP address.</p>

      <h2>If you make an account</h2>
      <p>An account is optional. The app works without one. You only need an account for a paid plan.</p>
      <p>If you make one on this website, we keep:</p>
      <ul>
        <li>your email address</li>
        <li>how you signed in: with Google, or with a link sent to your email</li>
        <li>when the account was made and when you last signed in</li>
        <li>if you sign in with Google, the name and profile picture Google gives us with your address</li>
        <li>what you choose to tell us when you join: what to call you, whether it is for you or for work, and a task you have in mind. You can skip all three</li>
      </ul>
      <p>Sign-in is handled by Google Firebase Authentication, which stores these details for us. There is no password. To keep you signed in, a sign-in token is kept in your browser’s storage for this website.</p>
      <p>If you pay for a plan or for credits, the payment is handled by Stripe. We do not see or keep your card details. With your account we keep your plan, your credits, and a record of your payments, of changes to your credits, and of sign-ins and changes you make on the account page.</p>
      <p>You can delete your account at any time on the account page. That cancels any plan and removes the account and what is kept with it. Stripe keeps the payment records the law requires, and we keep one line saying an account was deleted, with no name or email address.</p>

      <section className="later" aria-labelledby="later-title">
        <span className="tag">Planned, not in effect yet</span>
        <h2 id="later-title">When plans with credits launch</h2>
        <p>We plan to add plans that include credits. When we do, this is how they will work:</p>
        <ul>
          <li>On plans that include credits, you will not need your own key. The content a task needs will pass through our servers on its way to the AI provider, which to begin with will be DeepSeek and no other. We will not store that content, read it or log it, and we will not use it for training. What DeepSeek does with it is set by DeepSeek’s own terms.</li>
          <li>For each request we will record how much it used (a count of tokens), when, and on which model, and take that from your credits. That count is all we will keep with your account: not the pages, not the mail, and not what the task was or what it did.</li>
        </ul>
        <p>None of this applies today. We will update this policy when these features launch.</p>
      </section>

      <h2>Your rights</h2>
      <p>You can ask us for a copy of the personal information we hold about you, and you can ask us to delete it. To do either, write to <span className="blank">[CONTACT EMAIL]</span>.</p>
      <p>We hold no personal information from the app. What the app has saved is on your Mac, and you can delete it there at any time. If you have an account, you can delete it yourself on the account page.</p>
      <p>Depending on where you live, you may have more rights under your local law, including the right to complain to your data protection authority.</p>

      <h2>Children</h2>
      <p>Daytone is not for anyone under 16. We do not knowingly collect information from children.</p>

      <h2>Changes to this policy</h2>
      <p>We may change this policy. When we do, we will change the date at the top of this page. If a change is important, we will say so clearly on this website.</p>

      <h2>Contact</h2>
      <p><span className="blank">[LEGAL ENTITY NAME]</span><br /><span className="blank">[REGISTERED ADDRESS]</span><br /><span className="blank">[CONTACT EMAIL]</span></p>
    </main>
  );
}
