import type { Metadata } from "next";
import Link from "next/link";
import { Pricing } from "@/components/pricing";
import { ScrollHint } from "@/components/scroll-hint";
import { Scrolled, Words } from "@/components/scrolled";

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

// The run in How it works: the first job is filled in while you watch, then the rest go by on a turning ring.
// The companies are made up.
const JOBS = [
  { co: "Northwind", host: "northwind.com", role: "Product manager", meta: "London · Hybrid · £90k–£110k", copy: "Own the roadmap for our booking app, used by two million people every month.", q: "Can you start within a month?" },
  { co: "Halcyon", host: "halcyon.io", role: "Senior product manager", meta: "Remote · £95k–£120k", copy: "Lead the team building our payments platform for small shops.", q: "Are you eligible to work in the UK?" },
  { co: "Larkspur", host: "larkspur.co", role: "Product lead", meta: "London · Hybrid · £100k", copy: "Shape a new product for independent pharmacies from the first sketch.", q: "Have you led a team before?" },
  { co: "Meridian Health", host: "meridianhealth.com", role: "Product manager", meta: "Manchester · Hybrid · £85k", copy: "Make booking a GP appointment take one minute, not twenty.", q: "Can you start within a month?" },
  { co: "Orbit Labs", host: "orbitlabs.dev", role: "Product manager, growth", meta: "London · £90k–£105k", copy: "Run the experiments that bring in our next million users.", q: "Are you eligible to work in the UK?" },
  { co: "Fernhill", host: "fernhill.com", role: "Group product manager", meta: "Hybrid · £120k", copy: "Look after three teams working on our learning app for schools.", q: "Have you led a team before?" },
  { co: "Quayside", host: "quayside.co.uk", role: "Product owner", meta: "Bristol · Hybrid · £80k", copy: "Bring our shipping tools for small sellers into one simple place.", q: "Can you start within a month?" },
  { co: "Atlas Freight", host: "atlasfreight.com", role: "Product manager", meta: "Leeds · £85k", copy: "Help lorries spend less time waiting and more time moving.", q: "Are you eligible to work in the UK?" },
  { co: "Brightwell", host: "brightwell.energy", role: "Product manager", meta: "London · Hybrid · £95k", copy: "Make home energy bills something people actually understand.", q: "Can you start within a month?" },
  { co: "Kestrel", host: "kestrel.app", role: "Senior product manager", meta: "Remote · £110k", copy: "Build the tools that help small charities raise more money.", q: "Have you led a team before?" },
  { co: "Pinewood Bank", host: "pinewoodbank.co.uk", role: "Product manager, savings", meta: "Edinburgh · Hybrid · £88k", copy: "Help people put a little away every month without thinking about it.", q: "Are you eligible to work in the UK?" },
  { co: "Tessellate", host: "tessellate.design", role: "Product manager", meta: "London · £92k", copy: "Shape the design tool used by forty thousand studios.", q: "Can you start within a month?" },
  { co: "Harbour & Co", host: "harbourandco.com", role: "Product lead, mobile", meta: "Brighton · Hybrid · £98k", copy: "Own our shopping app from first tap to doorstep.", q: "Have you led a team before?" },
  { co: "Lumen Travel", host: "lumentravel.com", role: "Product manager", meta: "Remote · £90k", copy: "Make planning a trip feel as good as taking one.", q: "Are you eligible to work in the UK?" },
  { co: "Verdant", host: "verdant.farm", role: "Product manager", meta: "Cambridge · £86k", copy: "Give farmers one place to plan, plant and sell.", q: "Can you start within a month?" },
  { co: "Signal Point", host: "signalpoint.io", role: "Principal product manager", meta: "London · Hybrid · £125k", copy: "Lead the platform that keeps a thousand websites online.", q: "Have you led a team before?" },
];

// The other windows on the ring, so they are not all the same page: three layouts in turn (side by side,
// stacked, a two-step form), each company with its own colour, and a different extra question on each.
const COLOURS = ["#5E8BFF", "#FF7A59", "#2EC4A6", "#B583FF", "#F5B83D", "#FF5C8A", "#3DB2FF", "#8BD450"];
const EXTRAS: [string, string, boolean?][] = [
  ["LinkedIn profile", "linkedin.com/in/johndoe"],
  ["Years of experience", "6–8 years", true],
  ["Phone", "07700 900123"],
  ["Salary expectation", "£95,000"],
  ["Notice period", "4 weeks", true],
  ["Portfolio", "johndoe.com"],
];
type Job = (typeof JOBS)[number];
function Done() {
  return (
    <div className="apply-end">
      <span className="applied"><span className="ok-dot" aria-hidden="true"><svg className="icon"><use href="#i-check"/></svg></span>Your application has been submitted</span>
    </div>
  );
}
function Field({ label, value, select }: { label: string; value: string; select?: boolean }) {
  return (
    <div className="f">
      <span className="f-label">{label}</span>
      <span className="f-box">{value}{select ? <svg className="icon f-caret" aria-hidden="true"><use href="#i-chevron-right"/></svg> : <svg className="icon f-tick" aria-hidden="true"><use href="#i-check"/></svg>}</span>
    </div>
  );
}
function OtherApp({ j, i }: { j: Job; i: number }) {
  const look = ["split", "stack", "steps"][i % 3];
  const colour = COLOURS[i % COLOURS.length];
  const [l1, v1, s1] = EXTRAS[i % EXTRAS.length];
  const [l2, v2, s2] = EXTRAS[(i + 3) % EXTRAS.length];
  const logo = <span className="post-logo" style={{ background: colour }}>{j.co.slice(0, 1)}</span>;
  return (
    <div className={`app look-${look}`} data-i={i} style={{ "--brand": colour } as React.CSSProperties}>
      <div className="app-top">
        <span className="lights" aria-hidden="true"><i></i><i></i><i></i></span>
        <span className="app-url">{look === "stack" ? `jobs.${j.host}` : `careers.${j.host}`}</span>
      </div>
      {look === "stack" ? (
        <div className="app-body">
          <div className="post">
            {logo}
            <div><span className="post-co">{j.co}</span><h4 className="post-role">{j.role}</h4><p className="post-meta">{j.meta}</p></div>
          </div>
          <div className="apply">
            <span className="apply-h">Quick apply</span>
            <Field label="Résumé" value="John_Doe_CV.pdf" />
            <Field label={l1} value={v1} select={s1} />
            <Field label="Full name" value="John Doe" />
            <Field label="Email" value="john.doe@mail.com" />
            <Done />
          </div>
        </div>
      ) : look === "steps" ? (
        <div className="app-body">
          <div className="post">
            {logo}
            <span className="post-co">{j.co}</span>
            <h4 className="post-role">{j.role}</h4>
            <p className="post-meta">{j.meta}</p>
            <p className="post-copy">{j.copy}</p>
          </div>
          <div className="apply">
            <span className="apply-h">A few more questions</span>
            <span className="apply-steps"><i className="on"></i><i className="on"></i><span>Step 2 of 2</span></span>
            <Field label={l1} value={v1} select={s1} />
            <Field label={l2} value={v2} select={s2} />
            <span className="f-check"><i><svg className="icon"><use href="#i-check"/></svg></i>I agree to be contacted about this role</span>
            <Done />
          </div>
        </div>
      ) : (
        <div className="app-body">
          <div className="post">
            {logo}
            <span className="post-co">{j.co}</span>
            <h4 className="post-role">{j.role}</h4>
            <p className="post-meta">{j.meta}</p>
            <p className="post-copy">{j.copy}</p>
            <ul className="post-facts"><li>Full time</li><li>Posted {(i % 6) + 1} days ago</li></ul>
          </div>
          <div className="apply">
            <span className="apply-h">Apply for this job</span>
            <Field label="Résumé" value="John_Doe_CV.pdf" />
            <Field label="Full name" value="John Doe" />
            <Field label={l1} value={v1} select={s1} />
            <div className="f">
              <span className="f-label">{j.q}</span>
              <span className="f-radios"><span className="r on"><i></i>Yes</span><span className="r"><i></i>No</span></span>
            </div>
            <Done />
          </div>
        </div>
      )}
    </div>
  );
}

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

      {/* How it works, told through one task, with nothing boxed in. The section holds the screen while it plays:
          the sentence is typed into a thin bar, the three questions take their turn and end on a green tick, then
          "Start task" opens a window that does the job, and the run counts up to all fifty applications.
          components/scrolled.tsx sets data-step, data-q, data-line and the counters as the page moves. */}
      <section id="how" className="flow pinned" aria-labelledby="how-title">
        <div className="pin">
          <h2 id="how-title" className="sr-only">How it works</h2>
          <div className="wrap stage-head">
            <p className="stage-title" aria-hidden="true">
              <span className="st" data-i="0">Step 1. You explain the task</span>
              <span className="st" data-i="1">Step 2. It asks the questions it needs</span>
              <span className="st" data-i="2">Step 3. It does it once, while you watch</span>
            </p>
          </div>
          <ol className="flow-stage">
            <li className="fs" data-i="0">
              <h3 className="step-title">1. You explain the task</h3>
              <p className="line-bar" aria-label="Apply for jobs for me, typed into the box">
                <span className="typed-line"><span className="type-in" data-full="Apply for jobs for me">Apply for jobs for me</span><span className="caret"></span></span>
                <span className="line-send" aria-hidden="true"><svg className="icon"><use href="#i-arrow-up"/></svg></span>
              </p>
              <p className="step-note">In your own words. No settings, no setup.</p>
            </li>
            <li className="fs" data-i="1">
              <h3 className="step-title">2. It asks the questions it needs</h3>
              <div className="qs">
                <div className="q">
                  <span className="q-count">Question 1 of 3</span>
                  <p className="q-text">What is the lowest salary you would take?</p>
                  <ul className="q-opts"><li><span className="radio" aria-hidden="true"></span>£50k</li><li><span className="radio" aria-hidden="true"></span>£70k</li><li className="on"><span className="radio" aria-hidden="true"></span>£90k</li><li><span className="radio" aria-hidden="true"></span>Type an amount</li></ul>
                </div>
                <div className="q">
                  <span className="q-count">Question 2 of 3</span>
                  <p className="q-text">Remote, hybrid or in the office?</p>
                  <ul className="q-opts"><li><span className="radio" aria-hidden="true"></span>Remote</li><li className="on"><span className="radio" aria-hidden="true"></span>Hybrid</li><li><span className="radio" aria-hidden="true"></span>In the office</li><li><span className="radio" aria-hidden="true"></span>Any</li></ul>
                </div>
                <div className="q">
                  <span className="q-count">Question 3 of 3</span>
                  <p className="q-text">Which cities?</p>
                  <ul className="q-opts"><li className="on"><span className="radio" aria-hidden="true"></span>London</li><li><span className="radio" aria-hidden="true"></span>Manchester</li><li><span className="radio" aria-hidden="true"></span>Edinburgh</li><li><span className="radio" aria-hidden="true"></span>Anywhere</li></ul>
                </div>
                <div className="q-done">
                  <span className="tick" aria-hidden="true"><svg className="icon"><use href="#i-check"/></svg></span>
                  <p>That’s all I need from you.</p>
                </div>
              </div>
            </li>
            <li className="fs" data-i="2">
              <h3 className="step-title">3. It does it once, while you watch</h3>
              <div className="watch">
                <p>Now watch me do it once.</p>
                <span className="btn sq start" aria-hidden="true"><svg className="icon play"><use href="#i-play"/></svg>Start task</span>
              </div>
              {/* the run: a careers page in a Mac window opens out of the button and the first application is filled
                  in; then the window steps back onto a ring and the rest of the applications go by to the left */}
              <div className="run" role="img" aria-label="onlyonce applying for a job on a careers page: it uploads John Doe's résumé, fills in his name and email, answers the question and submits. Then it applies to the rest: fifty jobs in 34 minutes, for an estimated $1.12.">
                {/* the count sits above the window, and travels with it */}
                <p className="run-count">Job <b className="n-done">50</b> of 50 applied</p>
                <div className="ring">
                  {JOBS.map((j, i) => i > 0 ? <OtherApp key={j.co} j={j} i={i} /> : (
                    <div className={i === 0 ? "app first" : "app"} data-i={i} key={j.co}>
                      <div className="app-top">
                        <span className="lights" aria-hidden="true"><i></i><i></i><i></i></span>
                        <span className="app-url">careers.{j.host}</span>
                      </div>
                      <div className="app-body">
                        <div className="post">
                          <span className="post-co">{j.co}</span>
                          <h4 className="post-role">{j.role}</h4>
                          <p className="post-meta">{j.meta}</p>
                          <p className="post-copy">{j.copy}</p>
                          <ul className="post-facts"><li>Full time</li><li>Posted 2 days ago</li></ul>
                        </div>
                        <div className="apply">
                          <span className="apply-h">Apply for this job</span>
                          <div className="f">
                            <span className="f-label">Résumé</span>
                            <span className="f-box f-file">
                              <svg className="icon f-doc" aria-hidden="true"><use href="#i-file"/></svg>
                              <span className="f-name">John_Doe_CV.pdf</span>
                              <span className="f-up">Upload file</span>
                              <span className="f-loading">Uploading John_Doe_CV.pdf <span className="f-pc">100%</span></span>
                              <span className="f-done">Uploaded<svg className="icon f-tick" aria-hidden="true"><use href="#i-check"/></svg></span>
                              <span className="f-bar" aria-hidden="true"></span>
                            </span>
                          </div>
                          <div className="f"><span className="f-label">Full name</span><span className="f-box f-nm"><span className="f-type" data-full="John Doe">John Doe</span><svg className="icon f-tick" aria-hidden="true"><use href="#i-check"/></svg></span></div>
                          <div className="f"><span className="f-label">Email</span><span className="f-box f-em"><span className="f-type" data-full="john.doe@mail.com">john.doe@mail.com</span><svg className="icon f-tick" aria-hidden="true"><use href="#i-check"/></svg></span></div>
                          <div className="f">
                            <span className="f-label">{j.q}</span>
                            <span className="f-radios"><span className="r on"><i></i>Yes</span><span className="r"><i></i>No</span></span>
                          </div>
                          <div className="apply-end">
                            <span className="apply-btn">Submit application</span>
                            <span className="applied"><span className="ok-dot" aria-hidden="true"><svg className="icon"><use href="#i-check"/></svg></span>Your application has been submitted</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="run-foot">
                <div className="bar-track"><div className="bar-fill"></div></div>
                <p className="run-stats"><b className="n-min">34</b> minutes · Estimated cost <b className="n-cost">$1.12</b></p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* Examples, as a wheel like the iPhone's time picker: as the page scrolls the tasks turn upwards, the one
          in the middle lit, the others shrinking and fading round the drum (components/scrolled.tsx turns it). */}
      <section className="wheel-sec pinned" aria-labelledby="wheel-title">
        <div className="pin">
          <div className="wrap wheel-grid">
            <div>
              <span className="kicker">Examples</span>
              <h2 id="wheel-title" className="display two"><span>You’ve done it a thousand times.</span><span>Never again.</span></h2>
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
          <div className="works-head reveal">
            <span className="kicker">Works with everything</span>
            <h2 id="works-title" className="display two"><span>Every model.</span><span>Every app.</span></h2>
          </div>
          <div className="works-block reveal">
            <p className="works-label">Use a key from any of these AI models</p>
            <ul className="works-models">
              {MODELS.map(([file, name]) => (
                <li key={file}><img src={`/assets/providers/${file}.svg`} width="28" height="28" alt="" loading="lazy" /><span>{name}</span></li>
              ))}
            </ul>
          </div>
          <div className="works-block reveal">
            <p className="works-label">It works in the apps and websites you already use</p>
            <ul className="works-apps">
              {APPS.map(([file, name, dir]) => (
                <li key={file}><img src={`/assets/${dir || "brands"}/${file}.png`} width="52" height="52" alt={name} title={name} loading="lazy" /></li>
              ))}
              {SITES.map(([file, name]) => (
                <li key={file}><img src={`/assets/sites/${file}.svg`} width="46" height="46" alt={name} title={name} loading="lazy" /></li>
              ))}
            </ul>
            <p className="works-more">And anything else on your Mac or the web</p>
          </div>
        </div>
      </section>


      {/* Private by design */}
      <section id="privacy" data-hold aria-labelledby="privacy-title">
        <div className="wrap">
          <div className="head reveal">
            <img className="priv-sat" src="/assets/space/hubble.jpg" alt="" aria-hidden="true" />
            <h2 id="privacy-title">Private by design</h2>
            <p>Your work stays yours.</p>
          </div>
          <ul className="strip reveal">
            <li className="cell">
              <svg className="icon" aria-hidden="true"><use href="#i-mac"/></svg>
              <h3>It stays on your Mac</h3>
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
          <p className="more reveal"><Link className="textlink" href="/privacy"><span>Read the privacy policy</span><svg className="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg></Link></p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" data-hold aria-labelledby="pricing-title">
        <div className="wrap">
          <div className="head reveal">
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
      <ScrollHint />
    </main>
  );
}
