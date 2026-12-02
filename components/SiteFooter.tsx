import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="siteFooterBrand">FOOTBALL COACH AI <span>Train smarter. Play sharper.</span></div>
      <nav aria-label="Legal and support">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/safety">Player safety</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <p>AI feedback is an estimate and does not replace qualified in-person coaching.</p>
    </footer>
  );
}
