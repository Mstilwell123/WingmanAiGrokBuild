import Link from "next/link";
import { HeaderSearch } from "@/components/HeaderSearch";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="page-wrap header-bar">
        <Link href="/" className="wordmark">
          WingmanAI
        </Link>
        <HeaderSearch />
        <nav aria-label="Primary" className="header-nav">
          <Link href="/scam-help" className="header-action" aria-label="Scam help">
            <span className="header-label-full">Scam help</span>
            <span className="header-label-short">Help</span>
          </Link>
          <Link href="/pricing" className="header-action" aria-label="Pricing">
            <span className="header-label-full">Pricing</span>
            <span className="header-label-short">Plans</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
