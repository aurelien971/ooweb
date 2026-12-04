import Link from "next/link";

export function Foot() {
  return (
    <footer className="foot">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="onlyonce, home">
          <img className="on-light" src="/assets/mark.svg" width="26" height="26" alt="" />
          <img className="on-dark" src="/assets/mark-dark.svg" width="26" height="26" alt="" />
          <span>onlyonce</span>
        </Link>
        <p>© 2026 onlyonce</p>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
