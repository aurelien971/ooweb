import { Dial } from "@/components/daytone/dial";
import { Film } from "@/components/daytone/film";
import { Get } from "@/components/daytone/get";
import { Prices } from "@/components/daytone/prices";
import { Rail } from "@/components/daytone/rail";
import { Reasons } from "@/components/daytone/reasons";
import { Sky } from "@/components/daytone/sky";
import { Top } from "@/components/daytone/top";
import { Wheel } from "@/components/daytone/wheel";
import { Sprite } from "@/components/sprite";
import { LATEST } from "@/lib/posts";
import { FACTS } from "@/lib/site";

// The whole site is this page. The words are for a five-year-old: short, plain, about the reader and never about us.
// Every line has to be true of the app today. The look follows brand/daytone/PURE.md.
const DOWNLOAD = "/downloads/daytone.dmg";

// "Examples" covers two sections: the wheel, and the apps under it.
const STOPS: [string, string][] = [
  ["start", "Start"], ["film", "Demo"], ["examples", "Examples"], ["private", "Why Daytone"], ["pricing", "Pricing"],
];

// "55" (components/daytone/reasons.tsx): DeepSeek Flash outside its busy hours against GPT-6.2 Astra, list prices for the same amount
// of text, read again on 29 Dec 2026 ($0.15 and $0.60 against $8 and $40 per million tokens: 53 and 67 times, 55 or more once a
// twenty-eighth of it is what the AI writes back). In its busy hours (35 a week) it is 27 to 33 times. Check both price pages
// before changing or keeping this line.
const APPS: [name: string, icon: string][] = [
  ["Instagram", "sites/instagram.svg"], ["TikTok", "sites/tiktok.svg"], ["WhatsApp", "apps/whatsapp.png"], ["YouTube", "sites/youtube.svg"], ["Facebook", "sites/facebook.svg"],
  ["LinkedIn", "brands/linkedin.png"], ["X", "sites/x.svg"], ["Pinterest", "sites/pinterest.svg"], ["Mail", "apps/mail.png"], ["Gmail", "sites/gmail.svg"],
  ["Messages", "apps/messages.png"], ["Telegram", "sites/telegram.svg"], ["Reddit", "sites/reddit.svg"], ["Safari", "apps/safari.png"], ["Chrome", "apps/google-chrome.png"],
  ["Shopify", "sites/shopify.svg"], ["Etsy", "sites/etsy.svg"], ["eBay", "sites/ebay.svg"], ["Airbnb", "sites/airbnb.svg"], ["Indeed", "brands/indeed.png"],
  ["Drive", "sites/googledrive.svg"], ["Notion", "sites/notion.svg"], ["Notes", "apps/notes.png"], ["Numbers", "apps/numbers.png"], ["Xero", "brands/xero.png"],
  ["QuickBooks", "brands/quickbooks.png"], ["HubSpot", "brands/hubspot.png"], ["Pages", "apps/pages.png"], ["Reminders", "apps/reminders.png"], ["Finder", "apps/finder.png"],
];

export default function Home() {
  return (
    <div className="day">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FACTS).replace(/</g, "\\u003c") }} />
      <Sky />
      <Sprite />
      <Top download={DOWNLOAD} latest={LATEST} />
      <Rail stops={STOPS} />
      <main className="all">
        <section id="start" className="hero">
          <Dial className="round" />
          <h1><span>Automate anything</span> <span>you’ve done manually</span></h1>
          <Get href={DOWNLOAD}>Download for Mac</Get>
        </section>

        <section id="film">
          <h2>See it work, start to finish</h2>
          <Film />
          <p className="small">Job hunting is just the example.</p>
        </section>

        <section id="examples">
          <Wheel title="Can automate literally anything" />
        </section>

        <section id="apps">
          <h2>Works with the apps you already use</h2>
          <ul className="apps glass">
            {APPS.map(([name, file]) => <li key={name}><span><img src={`/assets/${file}`} width="56" height="56" alt="" loading="lazy" /></span>{name}</li>)}
          </ul>
        </section>

        <section id="private">
          <h2>Big jobs. Tiny bill.</h2>
          <Reasons />
          <p className="tiny quiet">Against OpenAI’s top AI, using DeepSeek outside its busy hours. List prices, December 2026. The AI sees only what a task needs.</p>
        </section>

        <section id="pricing">
          <h2>Two simple prices</h2>
          <Prices />
        </section>

        <section id="end" className="last">
          <Dial className="round" />
          <h2>Got a boring job?</h2>
          <Get href={DOWNLOAD}>Download for Mac</Get>
          <footer className="small">
            <a href="/enterprise">Companies</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </footer>
        </section>
      </main>
    </div>
  );
}
