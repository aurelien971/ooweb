import type { Metadata } from "next";
import { SignIn } from "@/components/sign-in";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your onlyonce account.",
  robots: { index: false },
};

// The form, small and centred on the full screen.
export default function Login() {
  return (
    <main id="main" className="sign">
      <SignIn />
    </main>
  );
}
