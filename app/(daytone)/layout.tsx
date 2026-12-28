import type { Metadata, Viewport } from "next";
import { Mulish } from "next/font/google";
import "./daytone.css";

// Mulish, thin (his choice, 2026-12-28): its even lines match the logo. next/font keeps it on this site, so no
// request goes to Google when the page is visited.
const mulish = Mulish({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-mulish", display: "swap" });

const SAY = "I made an app for my Mac. I show it a boring job once. Then it does that job for me, as many times as I like.";

export const metadata: Metadata = {
  title: "Daytone",
  description: SAY,
  icons: { icon: "/daytone/icon.svg", apple: "/daytone/icon-256.png" },
  openGraph: { title: "Daytone", description: SAY, type: "website" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function DaytoneLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mulish.variable}>
      <body>{children}</body>
    </html>
  );
}
