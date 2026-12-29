import { PLANS } from "./plans";

// Daytone next to other tools, one page each (/compare/...). Everything about another tool was read on its own site on the
// day in READ, and each page links to it. We have not tested them side by side, and the pages say so. Read the sources
// again before changing READ, and say when the other tool is the better pick.
export const READ = "29 December 2026";
const year = PLANS[0].year;

export type Compare = {
  slug: string; name: string; hue: number; line: string; title: string; about: string; short: string;
  them: string[]; us: string[]; rows: [what: string, daytone: string, them: string][]; source: [name: string, href: string][];
};

const us = {
  how: "Say it in your own words, or show it once",
  where: "On your Mac, on websites, in Mail and in other Mac apps",
  price: `From $${year} a month, paid yearly, and the AI on top with your own key`,
  off: "No. Your Mac has to be on, with Daytone open",
};

export const COMPARES: Compare[] = [
  {
    slug: "keyboard-maestro", name: "Keyboard Maestro", hue: 9, line: "Exact steps you build, or a task you describe",
    title: "Daytone vs Keyboard Maestro: which one for your Mac?", about: "Keyboard Maestro runs the exact steps you build. Daytone works out the steps from what you say. When to pick each one.",
    short: "Pick Keyboard Maestro if the steps never change and you like building things. Pick Daytone if the task needs some reading or judgement, or you don’t want to build anything.",
    them: ["The steps are the same every time", "You want it to happen the moment you press a key", "You want to pay once", "Nothing should be sent to an AI"],
    us: ["The page or the email is different each time", "You’d rather explain the task than build it", "You want to be asked before something is sent"],
    rows: [["How you set it up", us.how, "Build a macro, step by step"], ["What it’s best at", "Tasks that need reading", "Fast, exact, repeated steps"], ["Uses AI to work", "Yes, always", "Not needed"], ["Price", us.price, "$36 once, for one person on up to five Macs"]],
    source: [["Keyboard Maestro’s store", "https://www.keyboardmaestro.com/main/store"]],
  },
  {
    slug: "apple-shortcuts", name: "Apple Shortcuts", hue: 4, line: "Free on your Mac, and often enough",
    title: "Daytone vs Apple Shortcuts: do you need more than the free one?", about: "Shortcuts comes with your Mac and is free. When it’s enough, and when a task needs something that can read a page and decide.",
    short: "Try Shortcuts first. It’s free and already on your Mac. Pick Daytone when the task happens on websites, or changes a little every time.",
    them: ["The apps you use have actions in Shortcuts", "You want it on your iPhone too", "You want it free"],
    us: ["The task happens on websites", "Each time is a little different", "You want to watch it work and correct it by talking"],
    rows: [["How you set it up", us.how, "Put actions together, or describe it to Siri on macOS 27 with Apple Intelligence"], ["Runs by itself", "Yes, at a time you pick", "Yes, with automations"], ["Works on iPhone", "No, only Mac", "Yes"], ["Price", us.price, "Free with your Mac"]],
    source: [["What’s new in Shortcuts, from Apple", "https://support.apple.com/en-us/149045"]],
  },
  {
    slug: "chatgpt", name: "ChatGPT", hue: 7, line: "An assistant for everything, or a list of jobs",
    title: "Daytone vs ChatGPT for doing tasks on a Mac", about: "ChatGPT’s desktop app can now use the apps on your Mac. Daytone does the same few boring jobs again and again. How they differ.",
    short: "Pick ChatGPT if you want one assistant for questions, writing and the odd task. Pick Daytone if you have a set of boring jobs you want done the same way each time.",
    them: ["You already use it for everything else", "The task is a one-off", "You’re on Windows"],
    us: ["You do the same job every day or week", "You want to choose which AI does the work", "You want a table of what was done, kept on your Mac"],
    rows: [["What it’s for", "Jobs you repeat", "Almost anything you ask"], ["Can be shown a task once", "Yes", "Yes, with Record & Replay on a Mac"], ["Can use Mac apps", "Yes", "Yes, with Computer Use, where it’s offered"], ["Asks first", "Before it sends, orders or pays, on a new task", "Before it uses an app"], ["Works on", "Mac", "Mac and Windows"], ["Which AI", "Claude, ChatGPT or DeepSeek with your own key", "ChatGPT"]],
    source: [["Computer Use, from OpenAI", "https://learn.chatgpt.com/docs/computer-use"], [", and Record & Replay", "https://learn.chatgpt.com/codex/extend/record-and-replay"]],
  },
  {
    slug: "gemini", name: "Gemini", hue: 5, line: "Free in four countries, or your choice of AI",
    title: "Daytone vs Gemini for Mac: which one should do your tasks?", about: "Google’s Gemini app can now use the apps on your Mac, free in four countries. When to pick it, and when Daytone fits better.",
    short: "Pick Gemini if you’re in a country where it’s offered and want to try this for free. Pick Daytone if you’re somewhere else, or want a set of jobs that run on your choice of AI.",
    them: ["You’re in the US, India, Japan or Korea", "You want to try it for free", "You already use Google for most things"],
    us: ["Gemini can’t use Mac apps in your country yet", "You want to choose which AI does the work", "Your Mac is on macOS 13 or 14"],
    rows: [["What it’s for", "Jobs you repeat", "Almost anything you ask"], ["Can use Mac apps", "Yes", "Yes, with computer use"], ["Where", "Anywhere you can download it", "In English, in the US, India, Japan and Korea, for adults with a personal account"], ["Asks first", "Before it sends, orders or pays, on a new task", "Before it uses an app, and it may ask before sensitive steps"], ["Your Mac", "Apple chip, macOS 13 or later", "Apple chip, macOS 15 or later"], ["Price", us.price, "Free where it’s offered"]],
    source: [["Gemini’s release notes, from Google", "https://gemini.google/us/release-notes/"]],
  },
  {
    slug: "zapier", name: "Zapier", hue: 2, line: "Joining online apps, or working like you do",
    title: "Daytone vs Zapier: cloud apps or your own Mac?", about: "Zapier joins online apps together in the cloud. Daytone works on your Mac, on the screens you use. Which one fits your task.",
    short: "Pick Zapier when both apps are on its list and it has to run day and night. Pick Daytone when there’s no connection between them, and a person would just click through it.",
    them: ["Both apps connect to Zapier", "It has to run while your Mac is off", "A whole team shares it"],
    us: ["The website has no connection to anything", "You’d normally do it by hand in a browser", "Some of the work is in Mac apps"],
    rows: [["How you set it up", us.how, "Pick apps, then what starts it and what happens next"], ["Works with", us.where, "More than 10,000 apps that connect to it"], ["Runs with your Mac off", us.off, "Yes, it runs in the cloud"], ["Price", us.price, "Free for 100 tasks a month. From $19.99 a month, paid yearly"]],
    source: [["Zapier’s pricing", "https://zapier.com/pricing"]],
  },
  {
    slug: "n8n", name: "n8n", hue: 11, line: "Built for technical teams, or for anyone",
    title: "Daytone vs n8n: which kind of automation do you need?", about: "n8n is a builder for technical people who join systems together. Daytone is for one person’s boring jobs on a Mac. How to choose.",
    short: "Pick n8n if you’re technical and want to join systems together on your own server. Pick Daytone if you want a job done on your Mac without building anything.",
    them: ["You’re happy to build and look after it", "It joins systems, not screens", "You want to run it on your own server"],
    us: ["You don’t want to build anything", "The job is done by clicking through pages", "It’s your own work, on your own Mac"],
    rows: [["How you set it up", us.how, "Build a workflow, piece by piece"], ["Who it’s for", "Anyone with a Mac", "Technical teams"], ["Runs with your Mac off", us.off, "Yes, in the cloud or on your server"], ["Price", us.price, "From €20 a month, paid yearly, for 2,500 runs. You can also run the free Community Edition yourself"]],
    source: [["n8n’s pricing", "https://n8n.io/pricing"]],
  },
];

// Which kind of tool for which job, for the page that lists them all
export const PICK: [job: string, tool: string, why: string][] = [
  ["Type the same words often", "Text replacement on your Mac", "It’s free, and built in"],
  ["The same exact steps, fast", "Keyboard Maestro", "It never has to think"],
  ["A simple chain of Apple apps", "Apple Shortcuts", "It’s free, and built in"],
  ["Two online apps that connect", "Zapier or n8n", "They run while your Mac is off"],
  ["A one-off job or a question", "ChatGPT", "It’s made for anything you ask"],
  ["Clicking through pages, again and again", "Daytone", "You say it or show it once"],
];
