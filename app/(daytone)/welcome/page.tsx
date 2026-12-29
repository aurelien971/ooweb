import type { Metadata } from "next";
import { Calm } from "@/components/daytone/calm";
import { Welcome } from "@/components/daytone/welcome";

export const metadata: Metadata = {
  title: "Welcome · Daytone",
  robots: { index: false },
};

export default function WelcomePage() {
  return <Calm><Welcome /></Calm>;
}
