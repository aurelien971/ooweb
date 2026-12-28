import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Bar } from "@/components/bar";
import { Foot } from "@/components/foot";
import { Motion } from "@/components/motion";
import { Sprite } from "@/components/sprite";
import "./globals.css";

// The type is Terafab's (his choice, 2026-12-04): Inter Tight Light for headlines, Inter for everything else.
// next/font serves both from this site, so no request goes to Google when the page is visited.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const tight = Inter_Tight({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-tight", display: "swap" });

export const metadata: Metadata = {
  title: { default: "onlyonce", template: "%s · onlyonce" },
  description:
    "onlyonce is a Mac app. Explain any task you need to do more than once, and watch it do it automatically.",
  icons: { icon: "/assets/favicon.svg", apple: "/assets/app-icon.png" },
  openGraph: {
    title: "onlyonce · Buy back your time",
    description: "Explain any task you need to do more than once, and watch it do it automatically.",
    type: "website",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#000000",
};

// Runs before the page is drawn, so nothing flashes: whether someone is signed in
// ("Account" instead of "Sign in"), and that scripts are running.
const BEFORE_PAINT = `(function(){var r=document.documentElement;r.classList.add("js");try{if(localStorage.getItem("oo-in")==="1")r.setAttribute("data-in","1")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${tight.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
      </head>
      <body>
        <Sprite />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Bar />
        {children}
        <Foot />
        <Motion />
      </body>
    </html>
  );
}
