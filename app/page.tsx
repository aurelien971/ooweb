import type { Metadata } from "next";
import Link from "next/link";
import { MacDemo } from "@/components/mac-demo";
import { Pricing } from "@/components/pricing";
import { Scrolled, Words } from "@/components/scrolled";
import { Tour } from "@/components/tour";

export const metadata: Metadata = {
  title: { absolute: "onlyonce · Buy back your time" },
  description: "onlyonce is a Mac app. Explain any task you need to do more than once, and watch it do it automatically.",
};

// The wheel: things people do again and again, each something onlyonce can take over. The first is the one the
// rest of the page follows; the last says there is no end to the list.
const TASKS = [
  "Apply to 1,000 jobs", "Sort thousands of emails", "Chase unpaid invoices", "Find new leads", "File every receipt",
  "Book meetings", "Update the CRM after calls", "Rename and file photos", "Send the weekly report", "Reconcile bank statements",
  "Post on LinkedIn every morning", "Reply to customer emails", "Pay suppliers on time", "Fill in timesheets", "Track deliveries",
  "Compare flight prices", "Order the weekly shop", "Clean up Downloads", "Write up meeting notes", "Onboard new clients",
  "Send invoices on the 1st", "Chase signatures", "Update stock levels", "List products on Etsy", "Answer reviews",
  "Schedule social posts", "Collect testimonials", "Enter expenses", "Pull the monthly numbers", "Check competitors’ prices",
  "Watch job boards", "Send birthday messages", "Download bank statements", "Prepare the VAT return", "Fill in forms",
  "Copy data between apps", "Update spreadsheets", "Follow up after calls", "Book the team’s travel", "Archive old projects",
  "Reply on WhatsApp", "Unsubscribe from newsletters", "Turn files into PDFs", "Pay the bills", "Renew subscriptions",
  "Send quotes", "Log support tickets", "Back up your files", "Research prospects", "And anything else",
];

// The scene behind the hero. While HERO_VIDEO is empty the still photograph is shown; once the video is made,
// put it in public/assets/space/ and name it here (for example "/assets/space/hero.mp4").
const HERO_VIDEO = "/assets/space/galaxy.mp4";

// Works with everything: the AI models whose keys it takes, and the apps it works in. App icons are the
// apps' own, in colour; model logos are the makers' own marks, in white.
const MODELS = [
  ["openai", "OpenAI"], ["anthropic", "Claude"], ["googlegemini", "Gemini"], ["deepseek", "DeepSeek"],
  ["mistralai", "Mistral"], ["meta", "Llama"], ["xai", "Grok"], ["qwen", "Qwen"],
];
// Social networks and the websites people use every day. Tiles are made from Simple Icons (CC0), in each
// brand's own colour.
const SITES = [
  ["facebook", "Facebook"], ["instagram", "Instagram"], ["x", "X"], ["tiktok", "TikTok"], ["youtube", "YouTube"],
  ["reddit", "Reddit"], ["pinterest", "Pinterest"], ["snapchat", "Snapchat"], ["threads", "Threads"], ["discord", "Discord"],
  ["telegram", "Telegram"], ["gmail", "Gmail"], ["googledrive", "Google Drive"], ["notion", "Notion"], ["etsy", "Etsy"],
  ["ebay", "eBay"], ["shopify", "Shopify"], ["airbnb", "Airbnb"], ["upwork", "Upwork"], ["paypal", "PayPal"],
];
const APPS = [
  ["mail", "Mail", "apps"], ["google-chrome", "Google Chrome", "apps"], ["safari", "Safari", "apps"], ["linkedin", "LinkedIn"],
  ["indeed", "Indeed"], ["hubspot", "HubSpot"], ["apollo", "Apollo"], ["xero", "Xero"], ["quickbooks", "QuickBooks"],
  ["sage", "Sage"], ["freshbooks", "FreshBooks"], ["numbers", "Numbers", "apps"], ["pages", "Pages", "apps"],
  ["keynote", "Keynote", "apps"], ["notes", "Notes", "apps"], ["reminders", "Reminders", "apps"], ["contacts", "Contacts", "apps"],
  ["messages", "Messages", "apps"], ["whatsapp", "WhatsApp", "apps"], ["finder", "Finder", "apps"], ["preview", "Preview", "apps"],
  ["photos", "Photos", "apps"], ["maps", "Maps", "apps"], ["figma", "Figma", "apps"], ["loom", "Loom", "apps"],
  ["freeform", "Freeform", "apps"], ["shortcuts", "Shortcuts", "apps"], ["facetime", "FaceTime", "apps"],
];

// Two full rows of sixteen on a wide screen: the first 20 apps, then the best-known sites.
const APPS_SHOWN = 20;

// The time scale. Worked out from 5 hours a day of repeated work, 5 days a week, 52 weeks a year:
// 5 × 5 × 52 = 1,300 hours a year, which is 54 days around the clock (1,300 ÷ 24).
// Over a 40-year working life that is 52,000 hours, or 5.9 years around the clock (52,000 ÷ 8,760).
const TIERS = [
  ["5 hours", "a day, on work you have done before"],
  ["1,300 hours", "a year. That is 54 days, around the clock"],
  ["6 years", "of your life, over a working life"],
];

// The words on this page are for someone who has heard of AI and automation and never set any of it up:
// plain sentences, no jargon, and what it does said outright.
export default function Home() {
  return (
    <main id="main">
      {/* Hero: a scene, not a slogan. Sunrise along the edge of the Earth (a stand-in until the video is made),
          fading into black at the left and the bottom so the words sit on it. */}
      <section className="scene-hero" aria-labelledby="hero-title">
        <div className="scene-media" aria-hidden="true">
          {HERO_VIDEO
            ? <video className="scene-img" src={HERO_VIDEO} poster="/assets/space/galaxy.jpg" autoPlay muted loop playsInline />
            : <img className="scene-img" src="/assets/space/hero.jpg" alt="" />}
          <div className="scene-fade"></div>
        </div>
        <div className="wrap scene-copy">
          <h1 id="hero-title" className="display">
            <span className="in" style={{ "--d": "80ms" } as React.CSSProperties}>Buy back</span>
            <span className="in" style={{ "--d": "220ms" } as React.CSSProperties}>your time.</span>
          </h1>
          <div className="scene-cta in" style={{ "--d": "500ms" } as React.CSSProperties}>
            <a className="btn sq" href="/downloads/onlyonce.dmg" download><svg className="icon apple" aria-hidden="true"><use href="#i-apple"/></svg>Download for Mac<svg className="icon chev" aria-hidden="true"><use href="#i-chevron-right"/></svg></a>
          </div>
        </div>
      </section>

      {/* The statement: it locks on screen in grey, then its words turn white one by one as you scroll
          (components/scrolled.tsx) */}
      <section className="until pinned" aria-label="Why onlyonce">
        <div className="pin">
          <div className="wrap">
            <p className="sentence"><Words text="Life is too short to spend time repeating manual tasks." /><br /><Words text="Why not automate it?" /></p>
          </div>
        </div>
      </section>

      {/* The time scale: it holds the screen while three figures take their turn
          (the script sets data-tier), over one still photograph of the whole Earth. */}
      <section id="time" className="tiers pinned" aria-labelledby="time-title">
        <div className="pin">
          <div className="tier-media" aria-hidden="true">
            <img className="tier-img still" src="/assets/space/tier-1.jpg" alt="" />
            <div className="tier-fade"></div>
          </div>
          <div className="wrap tier-copy">
            <span className="kicker">The time scale</span>
            <h2 id="time-title" className="display two"><span>Every task you repeat</span><span>is time you won’t get back.</span></h2>
            <ol className="tier-list">
              {TIERS.map(([k, v], i) => (
                <li key={k} data-i={i}><span className="tier-k">{k}</span><span className="tier-v">{v}</span></li>
              ))}
            </ol>
            <p className="tier-note">Based on 5 hours a day, 5 days a week, over a 40-year working life.</p>
          </div>
        </div>
      </section>

      {/* How it works: one task played through as a short film on a Mac (components/mac-demo.tsx). The same thing in
          words, for anyone who cannot see it. */}
      <section id="how" className="how pinned" data-hold aria-labelledby="how-title">
        <div className="pin">
          <div className="sr-only">
            <h2 id="how-title">How it works</h2>
            <ol>
              <li>You explain the task in your own words: “Apply for jobs for me.”</li>
              <li>It asks the questions it needs: the lowest salary you would take, remote or hybrid, and which cities.</li>
              <li>It does it once while you watch, filling in and sending the first application. Then it does the rest: fifty jobs in 36 minutes, for an estimated $1.12, saving you 7.34 hours.</li>
            </ol>
          </div>
          <MacDemo />
        </div>
      </section>

      {/* Examples, as a wheel like the iPhone's time picker: as the page scrolls the tasks turn upwards, the one
          in the middle lit, the others shrinking and fading round the drum (components/scrolled.tsx turns it). */}
      <section className="wheel-sec pinned" aria-labelledby="wheel-title">
        <div className="pin">
          <div className="wrap wheel-grid">
            <div>
              <h2 id="wheel-title" className="display two"><span>A few examples</span><span>of what you can automate.</span></h2>
            </div>
            <div className="wheel" aria-label="Fifty examples of tasks onlyonce can do">
              <ul className="wheel-list">
                {TASKS.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* These three hold the screen one after another, each sliding up over the last */}
      <div className="layers">

      {/* Works with everything: any AI model, any app on the Mac, any website */}
      <section id="works" className="works" data-hold aria-labelledby="works-title">
        <div className="wrap">
          <div className="works-head sc">
            <h2 id="works-title" className="display">Compatible with every model.</h2>
          </div>
          <div className="works-block sc">
            <p className="works-label">Bring your own API key from any of these models</p>
            <ul className="works-models">
              {MODELS.map(([file, name]) => (
                <li key={file}><img src={`/assets/providers/${file}.svg`} width="28" height="28" alt="" loading="lazy" /><span>{name}</span></li>
              ))}
            </ul>
          </div>
          <div className="works-block works-second">
            <h3 className="display">Compatible with every app.</h3>
            <ul className="works-apps">
              {APPS.slice(0, APPS_SHOWN).map(([file, name, dir]) => (
                <li key={file}><img src={`/assets/${dir || "brands"}/${file}.png`} width="52" height="52" alt={name} title={name} loading="lazy" /></li>
              ))}
              {SITES.slice(0, 32 - APPS_SHOWN).map(([file, name]) => (
                <li key={file}><img src={`/assets/sites/${file}.svg`} width="46" height="46" alt={name} title={name} loading="lazy" /></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* room to scroll while "Every app" comes in */}
      <div className="dwell" aria-hidden="true"></div>

      {/* Private by design */}
      <section id="privacy" data-hold aria-labelledby="privacy-title">
        <div className="wrap">
          <div className="head sc">
            <img className="priv-sat" src="/assets/space/hubble.jpg" alt="" aria-hidden="true" />
            <h2 id="privacy-title">Private by design</h2>
            <p>Your work stays yours.</p>
          </div>
          <ul className="strip sc">
            <li className="cell">
              <svg className="icon" aria-hidden="true"><use href="#i-mac"/></svg>
              <h3>Your data stays on your Mac</h3>
              <p>Your tasks, results and files are kept on your Mac.</p>
            </li>
            <li className="cell">
              <svg className="icon" aria-hidden="true"><use href="#i-key"/></svg>
              <h3>Your own AI key</h3>
              <p>It runs on your own key from Claude, OpenAI or DeepSeek. Only what a task needs is sent to them.</p>
            </li>
            <li className="cell">
              <svg className="icon" aria-hidden="true"><use href="#i-lock"/></svg>
              <h3>Keys in your Mac keychain</h3>
              <p>Your keys are kept encrypted in the Mac keychain.</p>
            </li>
          </ul>
          <p className="more sc"><Link className="textlink" href="/privacy"><span>Read the privacy policy</span><svg className="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg></Link></p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" data-hold aria-labelledby="pricing-title">
        <div className="wrap">
          <div className="head sc">
            <h2 id="pricing-title">Pricing</h2>
            <p>From $4.99 a month with your own key.</p>
          </div>
          <Pricing />
        </div>
      </section>
      </div>

      {/* Closing */}
      <section className="closing" aria-labelledby="closing-title">
        <div className="closing-media" aria-hidden="true"><img src="/assets/space/earthrise.jpg" alt="" /><div className="dots"></div></div>
        <div className="wrap reveal">
          <h2 id="closing-title" className="display two"><span>Stop repeating yourself.</span><span>Buy back your time.</span></h2>
          <div className="scene-cta">
            <a className="btn sq" href="/downloads/onlyonce.dmg" download><svg className="icon apple" aria-hidden="true"><use href="#i-apple"/></svg>Download for Mac<svg className="icon chev" aria-hidden="true"><use href="#i-chevron-right"/></svg></a>
          </div>
          <p className="fine">Apple silicon · macOS 13 or later</p>
        </div>
      </section>
      <Scrolled />
      <Tour />
    </main>
  );
}
