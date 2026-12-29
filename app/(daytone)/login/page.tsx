import type { Metadata } from "next";
import { Calm } from "@/components/daytone/calm";
import { SignIn } from "@/components/sign-in";

export const metadata: Metadata = {
  title: "Sign in · Daytone",
  description: "Sign in to your Daytone account.",
  robots: { index: false },
};

export default function Login() {
  return <Calm><SignIn /></Calm>;
}
