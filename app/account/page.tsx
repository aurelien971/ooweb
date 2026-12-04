import { redirect } from "next/navigation";

// The account page became the console. Old links and bookmarks land there.
export default function AccountPage() {
  redirect("/console");
}
