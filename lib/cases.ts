import type { Thin } from "@/components/daytone/thin";

// Jobs to hand over, one page each (/use-cases/...). What it does has to be something the app can really do. The questions
// and the results are examples, and the page says so.
export type Case = {
  slug: string; icon: Thin; hue: number; name: string; line: string; title: string; about: string;
  say: string; asks: string[]; does: string[]; get: string; heads: string[]; rows: string[][]; know: string;
};

export const CASES: Case[] = [
  {
    slug: "email-summary", icon: "mail", hue: 9, name: "Sum up your inbox", line: "Know what matters before your coffee",
    title: "Sum up your inbox every morning on a Mac", about: "Daytone reads your new email each morning and gives you one short list: what needs a reply, what can wait and what to ignore.",
    say: "Every morning at 8, read my new email and tell me what needs a reply",
    asks: ["Which mailbox should it read?", "Who always matters?", "What should it leave out?"],
    does: ["Reads what is new in your Mac’s Mail app", "Sorts what needs you from what doesn’t", "Writes one line for each email that matters"],
    get: "One short list, ready when you sit down", heads: ["From", "What it’s about", "What to do"],
    rows: [["Your landlord", "Boiler check on Tuesday", "Say yes or no"], ["The school", "Trip form", "Sign by Friday"], ["A shop", "Winter sale", "Nothing"]],
    know: "Your Mac has to be on, with Daytone open. The AI sees the emails it sums up.",
  },
  {
    slug: "receipts", icon: "receipt", hue: 1, name: "List your receipts", line: "From a messy folder to a clean table",
    title: "Turn receipts into a table on your Mac", about: "Give Daytone your receipts as photos, scans or PDFs. It reads the shop, the date and the amount, and puts them in one table.",
    say: "Read these receipts and list the shop, the date and the amount",
    asks: ["What should each line show?", "Should it group them by month?", "What if one is hard to read?"],
    does: ["Opens each photo, scan or PDF you give it", "Finds the shop, the date and the amount", "Adds each one to a table"],
    get: "One table instead of a shoebox", heads: ["Shop", "Date", "Amount"],
    rows: [["Corner Café", "3 March", "4.20"], ["City Trains", "5 March", "18.50"], ["Paper & Pens", "9 March", "12.75"]],
    know: "A faded or crumpled receipt can be misread, so check the amounts before you send them to anyone.",
  },
  {
    slug: "food-shop", icon: "basket", hue: 4, name: "Do the food shop", line: "The usual basket, filled for you",
    title: "Have your weekly food shop done on your Mac", about: "Daytone fills your online basket with your usual things, then stops and asks you before it orders.",
    say: "Fill my usual food shop every Thursday and show me before you order",
    asks: ["Which shop do you use?", "What do you always buy?", "What if something is sold out?"],
    does: ["Opens your shop’s website", "Adds your usual things to the basket", "Stops and shows you before it orders"],
    get: "A full basket, waiting for your yes", heads: ["Item", "How many", "Note"],
    rows: [["Milk", "2", ""], ["Apples", "6", ""], ["Brown bread", "1", "Yours was sold out"]],
    know: "Look over the basket before you say yes. Some shops don’t allow automated use, so check their rules.",
  },
  {
    slug: "forms", icon: "news", hue: 6, name: "Fill in forms", line: "Type it once, not fifty times",
    title: "Fill in the same online form again and again on a Mac", about: "If you type the same details into the same kind of form, Daytone can do it for you, one after another.",
    say: "Fill in this form for each person on my list",
    asks: ["Where is the list?", "What goes in each box?", "What if something is missing?"],
    does: ["Takes the next line of your list", "Fills in the form on the website", "Stops and asks before it sends"],
    get: "A record of what was sent, and what wasn’t", heads: ["Name", "Form", "How it went"],
    rows: [["A. Stone", "Club sign-up", "Sent"], ["B. Reed", "Club sign-up", "Sent"], ["C. Hill", "Club sign-up", "Phone number missing"]],
    know: "Watch the first few. Once they are right, you can let it send without asking.",
  },
  {
    slug: "web-research", icon: "eye", hue: 10, name: "Gather facts online", line: "Twenty tabs become one table",
    title: "Gather facts from websites into a table on a Mac", about: "Daytone visits the websites you choose, finds the facts you want and puts them side by side.",
    say: "Find ten holiday flats by the sea and list the price, the beds and the link",
    asks: ["Which websites should it look on?", "What is the most you’d pay?", "What makes one a no?"],
    does: ["Opens each website", "Reads the facts you asked for", "Leaves out what doesn’t fit"],
    get: "Everything side by side, easy to compare", heads: ["Place", "Price a night", "Beds"],
    rows: [["Harbour flat", "95", "2"], ["Dune house", "120", "3"], ["Pier studio", "70", "1"]],
    know: "Prices change, so open the page before you book. Some websites don’t allow automated use.",
  },
  {
    slug: "job-applications", icon: "bag", hue: 7, name: "Apply for jobs", line: "Each one with a CV that fits",
    title: "Apply for jobs from your Mac, with a CV made for each one", about: "Daytone finds jobs that fit, reorders and rewords your CV for each one and fills in the form. It never changes your employers, your dates or your numbers.",
    say: "Apply for 50 jobs for me",
    asks: ["What is the lowest pay you’d take?", "Remote, hybrid or in the office?", "Should it fit your CV to each job?"],
    does: ["Finds jobs that match what you said", "Fits your own CV to each one", "Fills in the form and asks before it sends"],
    get: "A table of every job, and where each one stands", heads: ["Company", "Job", "Stage"],
    rows: [["Company A", "Designer", "Applied"], ["Company B", "Designer", "Interview"], ["Company C", "Lead designer", "Skipped: pay too low"]],
    know: "Read the first CV closely. Some job sites don’t allow automated use, so check their rules.",
  },
];
