import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-wrap">
      <h1>Page not found</h1>
      <p>That category or page is not in WingmanAI.</p>
      <Link className="btn btn-primary" href="/">
        Back to categories
      </Link>
    </div>
  );
}
