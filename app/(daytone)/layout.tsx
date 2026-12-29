import type { Metadata, Viewport } from "next";
import { Mulish } from "next/font/google";
import { shared } from "@/lib/site";
import "./daytone.css";

// Mulish, thin (his choice, 2026-12-28): its even lines match the logo. next/font keeps it on this site, so no
// request goes to Google when the page is visited.
const mulish = Mulish({ subsets: ["latin"], variable: "--font-mulish", display: "swap" });

export const metadata: Metadata = {
  ...shared,
  alternates: { ...shared.alternates, types: { "application/rss+xml": "/feed.xml" } },
  title: "Daytone: automate repetitive tasks on your Mac",
  description: "Daytone is a Mac app that does repetitive computer tasks for you. Describe a task or show it once. It asks before it sends or pays.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6fafe" },
    { media: "(prefers-color-scheme: dark)", color: "#060608" },
  ],
};

export default function DaytoneLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mulish.variable}>
      <body>{children}</body>
    </html>
  );
}
