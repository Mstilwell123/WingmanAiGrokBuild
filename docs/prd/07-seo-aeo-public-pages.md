# 07 — SEO/AEO public pages

## Changelog
- Dec 15, 2026: Slice created (draft, nothing built).

## Goal
Ship public pages that search engines and answer engines can read: what Coach is, how it protects privacy, what it will not do, and plain-language category pages. Keyword research comes first and its terms go into source before publish.

## Status
Dec 15, 2026: DRAFT. Not started. Name and domain are not settled (app-coach D1); nothing is published without Mark's yes via Captain.

## Open requirements
| ID | Statement | Acceptance criterion | Priority |
|---|---|---|---|
| CG-S1 | Keyword research for the first categories chosen under Q2, in a markdown sheet with sources; no invented search volumes. | Sheet exists, every term has a source, and no volume appears without one. | MUST |
| CG-S2 | One H1 per page, a unique title and meta description, canonical, Open Graph. | Automated check passes on every route. | MUST |
| CG-S3 | JSON-LD (SoftwareApplication plus FAQPage on pages with a visible FAQ); schema matches visible text. | Rich Results test passes; no schema claim missing from the page. | MUST |
| CG-S4 | FAQ/AEO blocks written as direct answers (for example "Is Coach medical or legal advice?" "What happens if I think I'm being scammed?"). | Each FAQ has a visible block with a one-to-two sentence answer and the AARP helpline where relevant. | MUST |
| CG-S5 | sitemap.xml, robots.txt and llms.txt describing the app and its limits. | All three resolve on the preview. | MUST |
| CG-S6 | Keyword-true routes: category pages use the plain words from slice 01. | Route slugs and H1s match the researched terms. | SHOULD |
| CG-S7 | Core Web Vitals pass on mobile. | Lab LCP, INP and CLS are in Google's good ranges on the preview. | MUST |
| CG-S8 | Copy passes the Pragvance brand pass and no-invented-metrics rule; support address on the app's own domain per shared-core. | Brand pass result linked. | MUST |
| CG-S9 | Public pages carry only sourced facts and the guardrails (guide not diagnosis; scam path; no advice). | Copy review against README guardrails passes. | MUST |
| CG-S10 | Domain and publish. | Needs Mark's yes via Captain's card. | OUT UNTIL YES |

## Done
(none yet)

## Tables, APIs and settings
- No tables. Content comes from slice 01 for category pages.
- Settings: support@[app-domain] per [../shared-core.md](../shared-core.md); the domain is open.
- Stack: Vercel preview first (shared default).

## Acceptance checks
1. Every page has exactly one H1, a unique title and meta, and a canonical.
2. JSON-LD validates and matches visible text.
3. sitemap.xml, robots.txt and llms.txt resolve and llms.txt states the limits.
4. No unverified claim and no invented metric appears on any page.
5. Mobile Core Web Vitals pass on the preview.

## Links
- Earlier site slice: [../app-coach/10-marketing-site-seo-aeo.md](../app-coach/10-marketing-site-seo-aeo.md) (overlap, see README Q7)
- Slices: [01](01-content-model-case-library.md), [05](05-scam-emergency-path.md)
- Brand rules: [../shared-core.md](../shared-core.md)
- Parent: [README.md](README.md)
