import { GUARDRAIL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-wrap" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <p style={{ margin: "0 0 8px" }}>{GUARDRAIL}</p>
        <p style={{ margin: 0 }}>
          WingmanAI (WingmanAi.us) gives preparation help and questions to ask.
          It does not diagnose, give legal advice, file claims, or contact anyone
          for you. Notes stay on this device unless you export them.
        </p>
      </div>
    </footer>
  );
}
