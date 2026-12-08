// The jobs seen going by in the How it works film, which counts to fifty. The companies are made up.
// Company, job, where and pay, what it is about.
const ROWS: [string, string, string, string][] = [
  ["Northwind", "Product manager", "London · Hybrid · £90k–£110k", "Own the roadmap for our booking app, used by two million people every month."],
  ["Halcyon", "Senior product manager", "London · Hybrid · £95k", "Lead the team building our payments platform for small shops."],
  ["Larkspur", "Product lead", "London · Hybrid · £100k", "Shape a new product for independent pharmacies from the first sketch."],
  ["Meridian Health", "Product manager", "London · Hybrid · £92k", "Make booking a GP appointment take one minute, not twenty."],
  ["Orbit Labs", "Product manager, growth", "London · Hybrid · £95k", "Run the experiments that bring in our next million users."],
  ["Fernhill", "Group product manager", "London · Hybrid · £120k", "Look after three teams working on our learning app for schools."],
  ["Quayside", "Product owner", "London · Hybrid · £90k", "Bring our shipping tools for small sellers into one simple place."],
  ["Atlas Freight", "Product manager", "London · Hybrid · £94k", "Help lorries spend less time waiting and more time moving."],
  ["Brightwell", "Product manager", "London · Hybrid · £95k", "Make home energy bills something people actually understand."],
  ["Kestrel", "Senior product manager", "London · Hybrid · £110k", "Build the tools that help small charities raise more money."],
  ["Pinewood Bank", "Product manager, savings", "London · Hybrid · £98k", "Help people put a little away every month without thinking about it."],
  ["Tessellate", "Product manager", "London · Hybrid · £92k", "Shape the design tool used by forty thousand studios."],
  ["Harbour & Co", "Product lead, mobile", "London · Hybrid · £98k", "Own our shopping app from first tap to doorstep."],
  ["Lumen Travel", "Product manager", "London · Hybrid · £90k", "Make planning a trip feel as good as taking one."],
  ["Verdant", "Product manager", "London · Hybrid · £91k", "Give farmers one place to plan, plant and sell."],
  ["Signal Point", "Principal product manager", "London · Hybrid · £125k", "Lead the platform that keeps a thousand websites online."],
  ["Oakline", "Product manager", "London · Hybrid · £93k", "Make buying furniture online as sure as sitting on it."],
  ["Cobalt Pay", "Senior product manager", "London · Hybrid · £112k", "Look after card payments for twelve thousand cafés."],
  ["Hollin", "Product manager", "London · Hybrid · £90k", "Help landlords fix things before tenants have to ask."],
  ["Wrenfield", "Product owner", "London · Hybrid · £92k", "Run the booking system behind two hundred theatres."],
  ["Silverbirch", "Product manager, care", "London · Hybrid · £95k", "Give carers back the hour a day they spend on forms."],
  ["Nimbus Rail", "Product manager", "London · Hybrid · £97k", "Tell passengers what is happening before they wonder."],
];

const COLOURS = ["#5E8BFF", "#FF7A59", "#2EC4A6", "#B583FF", "#F5B83D", "#FF5C8A", "#3DB2FF", "#8BD450"];
const QUESTIONS = ["Can you start within a month?", "Are you eligible to work in the UK?", "Have you led a team before?"];

export type Job = { co: string; role: string; meta: string; copy: string; host: string; colour: string; q: string };
export const JOBS: Job[] = ROWS.map(([co, role, meta, copy], i) => ({
  co, role, meta, copy,
  host: `${co.toLowerCase().replace(/[^a-z]/g, "")}.com`,
  colour: COLOURS[i % COLOURS.length],
  q: QUESTIONS[i % QUESTIONS.length],
}));

// one more question on each page, so no two in a row ask the same things (label, answer, whether it is a menu)
export const EXTRAS: [string, string, boolean?][] = [
  ["LinkedIn profile", "linkedin.com/in/johndoe"],
  ["Years of experience", "6–8 years", true],
  ["Phone", "07700 900123"],
  ["Salary expectation", "£95,000"],
  ["Notice period", "4 weeks", true],
  ["Portfolio", "johndoe.com"],
];
