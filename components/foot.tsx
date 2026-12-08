import Link from "next/link";

// The small print, and nothing else
export function Foot() {
  return (
    <footer className="foot">
      <nav aria-label="Legal">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </nav>
    </footer>
  );
}
