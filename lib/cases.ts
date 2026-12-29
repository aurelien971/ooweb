import type { Thin } from "@/components/daytone/thin";

// Jobs to hand over, one page each (/use-cases/...). Each one crosses several apps, because that is the part people still do
// by hand. What it does has to be something the app can really do (checked in its code, 29 Dec 2026: it reads the Mail app,
// saved files, websites it is signed in to and the windows of other Mac apps; it writes documents, tables, lists and draft
// emails). The questions and the results are examples, and the page says so.
export type Source = "mail" | "calendar" | "whatsapp" | "notes" | "finder" | "safari";
export type Case = {
  slug: string; icon: Thin; hue: number; name: string; line: string; title: string; about: string;
  say: string; asks: [question: string, answer: string][]; reads: [from: Source, what: string][]; does: string[]; get: string; know: string;
  // what comes back: a table, or a short document
  heads?: string[]; rows?: string[][]; doc?: [heading: string, lines: string[]][];
  more: Change[];
};
// Something asked for once the result is there. A button gets a task of its own (`sub`), and what it finds arrives after it is
// pressed: a column in the table, or a part at the top of the document.
export type Change = {
  say: string; did: string; button?: string; sub?: string; note?: string;
  col?: [head: string, cells: string[]]; part?: [heading: string, lines: string[]]; tags?: string[];
};

export const CASES: Case[] = [
  {
    slug: "weekly-meeting", icon: "calendar", hue: 9, name: "Prepare the weekly meeting", line: "Everything that was said, in one plan",
    title: "Prepare for a weekly meeting from your emails, notes and calendar", about: "Daytone reads the week’s emails, the last transcript, your calendar and your notes, then writes the plan for the meeting in the format you like.",
    say: "Every Monday at 8, read this week’s emails, the last transcript and my calendar, and write the plan for my team meeting",
    asks: [["Which emails belong to this meeting?", "Anything from Priya or Tom"], ["Where do you keep the transcripts?", "In the Meetings folder"], ["How do you like your plan?", "Like last month’s. I’ve added it"]],
    reads: [["mail", "Every email about it since last Monday"], ["finder", "Last week’s transcript"], ["calendar", "Who is coming, and what’s due"], ["notes", "Your own notes"]],
    does: ["Reads the emails, the transcript, the calendar and your notes", "Works out what was promised, what is late and what to decide", "Writes the plan in your format, ready before you sit down"],
    get: "One plan, in the format you like",
    doc: [["Decide today", ["Move the launch to the 14th? Tom needs two more days"]], ["Promised last week", ["Priya: the new price list. Sent on Thursday", "Tom: book the venue. Nothing yet"]], ["Ask", ["Tom: is the venue still free?", "Priya: who tells the customers?"]]],
    more: [
      { say: "Say where each thing came from", did: "Each line now says where it came from", tags: ["Tom’s email, Friday", "Transcript, 12:40", "Transcript, 31:05", "Your notes", "Priya’s email, Monday"] },
      { say: "Add a button that looks for late emails", did: "Found one new email", button: "Check again", sub: "Late emails", part: ["New since 8:00", ["Tom: the venue is booked, from 9 to 5"]] },
      { say: "Email it to the team at 9, once I’ve read it", did: "It waits for your yes", note: "Mondays at 9:00, to 4 people, after your yes" },
    ],
    know: "It reads a transcript you have saved or can open. It doesn’t join the call. Show it a plan you like, and it follows that format.",
  },
  {
    slug: "follow-ups", icon: "chat", hue: 2, name: "Follow up after every call", line: "What you promised, written up the same day",
    title: "Write follow-up emails from your call transcripts on a Mac", about: "Daytone reads the day’s call transcripts, writes each follow-up email and lists what you promised to whom. You read them before they go.",
    say: "At 6 each evening, read today’s call transcripts, write each follow-up email and list what I promised",
    asks: [["Where are the transcripts saved?", "In my Calls folder"], ["How do you usually sign off?", "“Talk soon”, and my first name"], ["What should never go in an email?", "Prices we haven’t agreed yet"]],
    reads: [["calendar", "Who you spoke to today"], ["finder", "The transcript of each call"], ["mail", "What you wrote to them before"]],
    does: ["Matches each call to the right person", "Finds what you promised, and by when", "Writes each email, then waits for your yes"],
    get: "Emails ready to send, and one list of promises", heads: ["Who", "You promised", "Email"],
    rows: [["Maya, Northside", "A price by Friday", "Ready to read"], ["Leo, Harbour", "Two examples", "Ready to read"], ["Ana, Fielding", "Nothing", "A short thank you"]],
    more: [
      { say: "Add when each one is due", did: "Added the dates", col: ["Due", ["Friday", "Monday", ""]] },
      { say: "Add a button that checks which ones I’ve done", did: "One done, one to go", button: "Check them", sub: "Promises kept", col: ["Done", ["Sent on Thursday", "Not yet", ""]] },
      { say: "Remind me the day before", did: "You’ll get a reminder", note: "A reminder the day before each one is due" },
    ],
    know: "Tell people when a call is recorded. A transcript can mishear a name or a number, so read each email before you say yes.",
  },
  {
    slug: "email-summary", icon: "mail", hue: 10, name: "Know what today needs", line: "Email, messages and calendar in one list",
    title: "Get one list of what needs you today, from email, messages and calendar", about: "Each morning Daytone reads your new email, your messages and your calendar, and gives you one short list of what needs you today.",
    say: "Every morning at 8, read my email, my messages and my calendar, and tell me what needs me today",
    asks: [["Which chats should it read?", "Family, and the football team"], ["Who always matters?", "My landlord, the school and Maya"], ["What should it leave out?", "Newsletters and offers"]],
    reads: [["mail", "Everything new since yesterday"], ["whatsapp", "The chats you chose"], ["calendar", "Today and tomorrow"]],
    does: ["Reads what is new in all three places", "Sorts what needs you from what doesn’t", "Writes one line for each thing that matters"],
    get: "One short list, before your coffee", heads: ["What", "Where it was", "What to do"],
    rows: [["Boiler check, Tuesday", "Email, your landlord", "Say yes or no"], ["Dinner moved to 8", "WhatsApp, Sam", "Nothing"], ["Call at 11, no link", "Calendar", "Ask Maya for it"]],
    more: [
      { say: "Show me by when", did: "Added the times", col: ["By when", ["Tonight", "", "Before 11"]] },
      { say: "Write the replies for me", did: "Two replies are ready", col: ["Reply", ["Ready to read", "", "Ready to read"]] },
      { say: "Look again after lunch", did: "It looks twice a day now", note: "Every day at 8:00 and 13:30" },
    ],
    know: "Your Mac has to be on, with Daytone open. For chats, you let Daytone use that app first.",
  },
  {
    slug: "receipts", icon: "receipt", hue: 1, name: "Get the month to the accountant", line: "Every receipt found, in one table",
    title: "Collect a month of receipts into one table on your Mac", about: "Daytone looks for the month’s receipts in your folders, your email and the websites you buy from, and puts them in one table for your accountant.",
    say: "Find all of this month’s receipts and put them in one table for my accountant",
    asks: [["Which folders should it look in?", "Receipts, on my desktop"], ["Which shops do you buy from online?", "The print shop, and one for paper"], ["What does your accountant want to see?", "The date, the total and the tax"]],
    reads: [["finder", "Photos, scans and PDFs in your folder"], ["mail", "Receipts written in your emails"], ["safari", "Your orders on the shops’ websites"]],
    does: ["Looks in every place a receipt can hide", "Reads the shop, the date, the total and the tax", "Marks the ones it isn’t sure about"],
    get: "One table, ready to send on", heads: ["Shop", "Date and total", "Found in"],
    rows: [["Paper & Pens", "9 March, 12.75", "A photo"], ["City Trains", "5 March, 18.50", "Email"], ["Print Shop", "2 March, 64.00", "Their website"]],
    more: [
      { say: "Add what each one was for", did: "Added a column", col: ["For", ["Office", "Travel", "Flyers"]] },
      { say: "Add a button that checks them against my bank statement", did: "One is not on the statement", button: "Check", sub: "Match the statement", col: ["On the statement", ["Yes", "Yes", "Missing"]] },
      { say: "Do this on the last day of every month", did: "It’s on the calendar", note: "The last day of every month, at 18:00" },
    ],
    know: "It reads the words in an email, not files attached to it, so save those to the folder first. Check the totals before you send them on.",
  },
  {
    slug: "plan-a-trip", icon: "pin", hue: 4, name: "Plan a trip for everyone", line: "Dates, wishes and prices, all lined up",
    title: "Plan a group trip from your messages, calendar and travel websites", about: "Daytone reads what everyone said in the chat, finds the dates that work in your calendar, and checks prices on the websites you choose.",
    say: "Find a weekend away in May that fits my calendar and what everyone said in the family chat",
    asks: [["Which chat is it?", "The one called Family"], ["What is the most you’d pay?", "300 for the weekend"], ["What makes a place a no?", "No dogs allowed"]],
    reads: [["whatsapp", "Who wants what, in the chat"], ["calendar", "The weekends you’re free"], ["safari", "Places and prices for those dates"]],
    does: ["Picks out what each person asked for", "Finds the weekends that are free", "Checks prices, and leaves out what doesn’t fit"],
    get: "Three good options, and why", heads: ["Place", "When, for four", "Why it fits"],
    rows: [["Harbour flat", "9 May, 210", "Near the beach, for Sam"], ["Dune house", "16 May, 260", "Takes the dog"], ["Pier studio", "9 May, 170", "The cheapest"]],
    more: [
      { say: "Add how long the drive is", did: "Added the drive", col: ["Drive", ["1 h 40", "2 h 10", "1 h 25"]] },
      { say: "Add a button that checks the prices again", did: "One went down", button: "Check prices", sub: "Prices today", col: ["Today", ["195", "260", "170"]] },
      { say: "Write the message for the family chat", did: "The message is ready to read", note: "Message for Family, ready to read" },
    ],
    know: "Prices change, so open the page before you book. It doesn’t book or pay. Some websites don’t allow automated use, so check first.",
  },
  {
    slug: "job-applications", icon: "bag", hue: 3, name: "Apply for jobs", line: "Each one with a CV that fits",
    title: "Apply for jobs from your Mac, with a CV made for each one", about: "Daytone finds jobs that fit, reorders and rewords your CV for each one, fills in the form and keeps track of the answers. It never changes your employers, your dates or your numbers.",
    say: "Apply for 50 jobs for me",
    asks: [["What is the lowest pay you’d take?", "45,000"], ["Remote, hybrid or in the office?", "Remote, or two days in the office"], ["Should it fit your CV to each job?", "Yes, but never change my dates"]],
    reads: [["finder", "Your own CV"], ["safari", "Jobs that match what you said"], ["mail", "Answers from the companies"]],
    does: ["Finds jobs that match what you said", "Fits your own CV to each one, and fills in the form", "Reads the answers, and keeps one table up to date"],
    get: "A table of every job, and where each one stands", heads: ["Company", "Job", "Stage"],
    rows: [["Company A", "Designer", "Applied"], ["Company B", "Designer", "Interview"], ["Company C", "Lead designer", "Skipped: pay too low"]],
    more: [
      { say: "Add a button that finds who I know there, on LinkedIn", did: "You know people at two of them", button: "Refresh", sub: "LinkedIn connections", col: ["You know", ["Priya and Tom", "No one yet", "Maya"]] },
      { say: "Add what to do next", did: "Added the next step", col: ["Next step", ["Write to Priya", "Call, Tuesday at 10", "Nothing"]] },
      { say: "Every Friday, tell me how the week went", did: "You’ll hear from it on Fridays", note: "Fridays at 17:00, the week in five lines" },
    ],
    know: "Read the first CV closely. Some job sites don’t allow automated use, so check their rules.",
  },
];
