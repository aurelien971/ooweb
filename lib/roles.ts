// The founding team, one page each (/careers/...). HIRING says whether these jobs are open now. While it is false the pages
// call them planned, the form keeps someone's name for later, and search engines are not shown the role pages.
// The owner opened them, at this pay, on 29 December 2026. Turn it off when hiring stops.
export const HIRING = true;
export const POSTED = "2026-12-29";
export const WHERE = "London, UK, hybrid";

export type Role = { slug: string; name: string; team: string; hue: number; pay: string; share: string; line: string; do: string[]; bring: string[]; ask: string }; // ask: the one question only this role gets

export const ROLES: Role[] = [
  {
    slug: "founding-ai-engineer", name: "Founding AI engineer", team: "Building", hue: 9, pay: "$220,000 to $300,000", share: "0.75% to 1.5%",
    line: "Teach Daytone to do a job right, every time.",
    do: ["Make tasks finish without a person stepping in", "Build the tests that show if a change made it better or worse", "Make each task cheaper and faster to run"],
    bring: ["You’ve shipped something with AI that people rely on", "You measure before you trust", "You read what went wrong, line by line"],
    ask: "Tell us about a time an AI did the wrong thing. How did you find out why?",
  },
  {
    slug: "founding-mac-engineer", name: "Founding Mac engineer", team: "Building", hue: 7, pay: "$200,000 to $260,000", share: "0.75% to 1.5%",
    line: "Make it feel like it came with the Mac.",
    do: ["Own the app people open every day", "Make Daytone work better with more Mac apps", "Keep it quick, quiet and light on the battery"],
    bring: ["You’ve built a desktop app that people love", "You know what macOS lets an app do, and what it doesn’t", "You notice when something is a little slow"],
    ask: "Which Mac app do you admire most, and what would you fix in it?",
  },
  {
    slug: "founding-backend-engineer", name: "Founding backend and security engineer", team: "Building", hue: 11, pay: "$200,000 to $260,000", share: "0.75% to 1.5%",
    line: "Look after people’s accounts, money and trust.",
    do: ["Own accounts, payments and credits", "Decide what we should never keep, and prove we don’t", "Get us ready for companies with strict rules"],
    bring: ["You’ve run a service that handled real money", "You think like someone trying to break in", "You like fewer moving parts"],
    ask: "You take over a service that holds people’s money. What do you check first?",
  },
  {
    slug: "founding-product-designer", name: "Founding product designer", team: "Building", hue: 2, pay: "$180,000 to $240,000", share: "0.5% to 1.25%",
    line: "Make hard things look like nothing at all.",
    do: ["Design the app, the website and every word in between", "Watch people use it, then take things away", "Set the standard everyone else is held to"],
    bring: ["Work you can show that is simple and beautiful", "You write as carefully as you draw", "You can build what you design, at least roughly"],
    ask: "What is something you took out of a design, and why?",
  },
  {
    slug: "head-of-growth", name: "Head of growth", team: "Growing", hue: 4, pay: "$180,000 to $240,000", share: "0.5% to 1.25%",
    line: "Find everyone with a boring job to hand over.",
    do: ["Find the two or three ways people really discover us", "Turn first tries into daily habits", "Say no to the rest"],
    bring: ["You’ve grown something from very small", "You’re as happy writing as reading numbers", "You’d never trick someone into signing up"],
    ask: "How would you find a thousand people with a boring job to hand over?",
  },
  {
    slug: "video-and-stories", name: "Video and stories lead", team: "Growing", hue: 5, pay: "$130,000 to $180,000", share: "0.2% to 0.5%",
    line: "Show people the evening they got back.",
    do: ["Make short videos people watch to the end", "Tell true stories from people who use Daytone", "Run our channels like a tiny studio"],
    bring: ["Videos you’ve made that travelled", "You can film, cut and write by yourself", "You know when to stop"],
    ask: "Share a video you made that did well. Why did it work?",
  },
  {
    slug: "customer-lead", name: "Customer lead", team: "Growing", hue: 1, pay: "$120,000 to $160,000", share: "0.2% to 0.5%",
    line: "Be the person people are glad they wrote to.",
    do: ["Answer people quickly and kindly", "Set up first tasks with them", "Bring back what they said, so we fix the right thing"],
    bring: ["You explain things so anyone gets it", "You stay calm when someone isn’t", "You spot patterns, not only problems"],
    ask: "Someone writes: “It did the wrong thing, and I’m angry.” What do you answer?",
  },
  {
    slug: "chief-of-staff", name: "Chief of staff", team: "Running", hue: 12, pay: "$150,000 to $200,000", share: "0.25% to 0.75%",
    line: "Keep everything moving, and hand the boring parts to Daytone.",
    do: ["Run hiring, money and the legal side", "Take on whatever has no owner yet", "Run the company on Daytone, and tell us where it falls short"],
    bring: ["You’ve helped run a young company", "You finish things", "You write short, clear messages"],
    ask: "What did you last sort out that nobody had asked you to?",
  },
];
