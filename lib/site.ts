import type { Metadata } from "next";
import { PLANS } from "./plans";

// What the site says about itself to search engines and AI assistants. Nothing here is drawn on a page, and every line has
// to be true of the app today. No ratings, reviews or user numbers until they are real.

// The one address search engines should keep. ooweb-eight.vercel.app serves the same site and stays open: the Mac app and
// the payments still come back to it, so it must not be redirected.
export const SITE = "https://www.daytone.ai";

export const WHAT =
  "Daytone is a Mac app that does repetitive computer tasks for you. Describe a task or show it once, and it does it again for you.";

// Shared by both layouts. "./" is the page's own address, so every page names itself and drops anything after a "?".
export const shared: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: "Daytone",
  alternates: { canonical: "./" },
  icons: { icon: "/daytone/icon.svg", apple: "/daytone/icon-256.png" },
  // The title and description of a shared link are each page's own; Next fills them in.
  openGraph: {
    type: "website",
    siteName: "Daytone",
    url: "./",
    locale: "en_GB",
    images: [{ url: "/daytone/share.png", width: 1200, height: 630, alt: "Daytone. Automate anything you’ve done manually." }],
  },
  twitter: { card: "summary_large_image" },
};

const offer = (name: string, price: string, every: "month" | "year", about: string) => ({
  "@type": "Offer",
  name,
  description: about,
  price,
  priceCurrency: "USD",
  url: `${SITE}/#pricing`,
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price,
    priceCurrency: "USD",
    billingDuration: 1,
    billingIncrement: 1,
    unitCode: every === "month" ? "MON" : "ANN",
  },
});

// Facts about the maker, the site and the app, in the form search engines read (schema.org).
export const FACTS = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE}/#maker`, name: "Daytone", url: SITE, logo: `${SITE}/daytone/icon-256.png` },
    { "@type": "WebSite", "@id": `${SITE}/#site`, name: "Daytone", url: SITE, inLanguage: "en", publisher: { "@id": `${SITE}/#maker` } },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE}/#app`,
      name: "Daytone",
      url: SITE,
      description: WHAT,
      image: `${SITE}/daytone/icon-256.png`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "macOS 13 or later",
      publisher: { "@id": `${SITE}/#maker` },
      featureList: [
        "Learns by watching you once",
        "Unlimited tasks",
        "Asks before it sends or pays",
        "Your files stay on your Mac",
      ],
      offers: PLANS.flatMap((p) => {
        const name = p.ai ? "Daytone + AI" : "Daytone";
        const about = p.ai ? "AI included, 2,000 monthly credits." : "No AI included. Bring your own AI key.";
        return [offer(`${name}, paid monthly`, p.month, "month", about), offer(`${name}, paid yearly`, p.billed, "year", about)];
      }),
    },
  ],
};
