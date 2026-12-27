# 01 — Content model and case library

## Changelog
- Dec 15, 2026: Slice created (draft, nothing built).

## Goal
Hold the 10 categories, their topics, the 74 numbered cases, the ⚠️ and 📅 flags and every cited source in one sourced model, so any screen or interview answer can point to a case and a link. No fact enters the app without a source (zero freelancing).

## Status
Dec 15, 2026: DRAFT. The content exists as research markdown only (cases 1–68 and 80–85; 69–79 unused); no tables or import exist. Q2, Q3 and Q6 are open.

## Open requirements
| ID | Statement | Acceptance criterion | Priority |
|---|---|---|---|
| CG-C1 | Category model for C1–C10; C3 (Warning and prevention) is cross-cutting with no primary cases. | Every one of the 74 cases has exactly one primary category; primary counts match the plan (C1 5, C2 6, C3 0, C4 10, C5 17, C6 2, C7 5, C8 10, C9 13, C10 6). | MUST |
| CG-C2 | Case record: number, title, situation, harm, Ask questions, arena, source link, ⚠️ flag, 📅 flag, primary category, also-categories. | Import rejects a case with no source link or no Ask list. | MUST |
| CG-C3 | Source record with audit status. | Each case links to at least one source; the 17 flagged sources (4 high, 4 medium, 9 low) and the dead link in case 35 show a recorded fix or an "unverified" marker. | MUST |
| CG-C4 | Cross-links between categories (the "also" lists in the plan). | A case shows in its primary category and as a cross-link in each "also" category. | MUST |
| CG-C5 | Human-route table: legal (estate-planning or other attorney, state bar referral, legal aid), scams (AARP Fraud Watch Network Helpline 877-908-3360, FTC, IC3, state AG), elder abuse (APS, long-term care ombudsman, police, 911), Medicare fraud (1-800-MEDICARE, Senior Medicare Patrol). | Every ⚠️ case resolves to at least one route. | MUST |
| CG-C6 | C3 content from the warnings research: exit line, positive tone, trusted contact, repetition, cooling-off rights, verify through a known number, pass it on. Templates A and B stay labeled untested drafts. | C3 screens link to the warnings file; no template is shown as proven. | SHOULD |
| CG-C7 | Gap cases drafted in a separate file: non-phone scams (email and text phishing, fake stores, romance, crypto investment, identity theft, sweepstakes by mail), trusted-professional scams, trust disputes after signing, recovery scams, prevention teaching. | Separate draft file exists with a source per case; the cases file is not edited. Blocked on Q3. | SHOULD |
| CG-C8 | Apply source-audit fixes to cases 1–55 before content is shown to users. | Fixes applied in the content store (not the research file) and the audit rerun shows 0 high. Needs Mark's yes to edit the cases file. | SHOULD |
| CG-C9 | State variation marker on cases whose rules differ by state. | A state-dependent case shows "rules vary by state" and the user's optional state when known. | SHOULD |

## Done
(none yet)

## Open questions (recommended answer first)
- **Q2 First categories.** Recommended: C2, C3, C1 and C8 first, matching Mark's lived experience. Alternative: C5 Housing first (17 cases).
- **Q3 Gap cases.** Recommended: draft the gap cases as a separate file (CG-C7). Alternative: ship the current 74 and add later.
- **Q6 Renumber trust cases 80–85 to 69–74.** Recommended: yes, because 69–79 are unused; it edits the cases file, so it needs Mark's yes and the content store should key on a stable internal ID, not the case number. Alternative: leave numbers and reserve 69–79.

## Tables, APIs and settings
- Tables (PROPOSED names): categories, topics, cases, case_categories (primary or cross-link), sources (with audit status and checked date), human_routes, case_routes.
- Content stays versioned and source-linked; edits are reviewed before they ship.
- APIs: none specified in the sources. Read-only content endpoints are defined when the slice is built.
- Settings: none.

## Acceptance checks
1. All 74 cases import with a primary category; the count per category matches CG-C1.
2. No case without a source link or Ask list can be published.
3. Every ⚠️ case shows a human route.
4. A search for a case number or keyword returns the case and its source link.

## Links
- Case library: /workspace/research/coach-prd/coach-50-use-cases-2026-12-14.md
- Category map and coverage check: /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md (section 1)
- Source audit: /workspace/research/coach-prd/source-audit-2026-12-14.md
- Scam channels and warnings: /workspace/research/coach-prd/senior-scam-channels-2026-12-14.md, /workspace/research/coach-prd/senior-scam-warnings-2026-12-14.md
- Parent: [README.md](README.md)
