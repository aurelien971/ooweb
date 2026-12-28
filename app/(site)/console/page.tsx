import type { Metadata } from "next";
import { Console } from "@/components/console";

export const metadata: Metadata = {
  title: "Console",
  description: "Your onlyonce account: credits, usage, plan and settings.",
  robots: { index: false },
};

export default function ConsolePage() {
  return <Console />;
}
