// The two plans: the one place their prices are written for this site. The price cards, the facts search engines read
// (lib/site.ts) and llms.txt all use it. Keep it in step with components/pricing.tsx and the Stripe prices
// (functions/setup/stripe-setup.js). The number is the same in dollars, euros and pounds (lib/currency.ts).
export const PLANS: { name: string; ai: boolean; month: string; year: string; billed: string; item: { month: string; year: string } }[] = [
  { name: "Simple", ai: false, month: "8.99", year: "4.99", billed: "59.88", item: { month: "own", year: "own_yearly" } },
  { name: "Pro", ai: true, month: "24.70", year: "19", billed: "228", item: { month: "plus", year: "plus_yearly" } },
];
