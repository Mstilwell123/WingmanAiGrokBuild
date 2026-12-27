import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div
        className="page-wrap"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          paddingTop: 0,
          paddingBottom: 0,
          width: "100%",
        }}
      >
        <Link href="/" className="wordmark">
          WingmanAI
        </Link>
        <nav aria-label="Primary" style={{ display: "flex", gap: 8 }}>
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
