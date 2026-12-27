# Coach — categories, interview and levels (vertical-slice PRD)

## Changelog
- Dec 27, 2026: Updated [10-monetization-affiliate-map.md](10-monetization-affiliate-map.md) with Deep Dive's 14-cluster additions: the impact.com + FlexOffers + Amazon Associates + Incogni Affiliate coverage stack, new programs per cluster, and FTC § 255.5 and Cal. B&P § 6155 notes. Draft only.
- Dec 27, 2026: Added [10-monetization-affiliate-map.md](10-monetization-affiliate-map.md), a draft partner map for monetizing the categories besides the subscription, starting with Mark's Incogni referral signup. Includes the attorney fee-sharing rule. Draft only.
- Dec 27, 2026: Added slice 09, Car Accident & Scene Capture (category 85, Worked Example #2 alongside Medical), from Mark's request. The app is now named WingmanAI (WingmanAi.us). Draft only.
- Dec 15, 2026: PRD v0.1 drafted by Webster from Mark's Dec 14 direction (categories, an AI interview that builds levels of understanding, tone shaped by scams, trusts and companies that seemed trustworthy), the Dec 14 plan, the case library and the dashboard prototype. Draft only: nothing deployed, merged or published; no real user data.

## Goal
Give an ordinary person, or a family member helping them, a guided way to check a high-stakes situation (a scam call, a trust seminar, a medical bill, an eviction notice) before they sign, pay or decide. The app sorts the situation into a category, runs a short safety-first AI interview that builds a level of understanding per category, and ends with the right questions to ask and a named human route.

## Status
Dec 15, 2026: DRAFT. Slice 02 has a local prototype (sample data only); nothing else is built. No real users, no storage of real data, nothing published. Five Coach plan decisions plus the case-renumbering question are open (see Open questions).

## Relationship to app-coach/ (read this first)
- [../app-coach/README.md](../app-coach/README.md) is the earlier Coach PRD (Dec 14): a multi-arena capture spine (Capture, Consent Tap, Analyze, Route) with licensed Arena Packs. This folder (`coach/`) adds the front door the plan describes: categories plus an interview, on top of that spine. The plan says it "doesn't replace capture, and it doesn't change any PRD slice" (/workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md, Alignment section).
- Overlap to resolve: app-coach slices 07 (caregiver sharing), 08 (web dashboard) and 10 (marketing site SEO/AEO) touch the same ground as slices 06, 02 and 07 here. Open question Q6 below. Until Mark answers, neither folder edits the other.

## Users
- A senior or homeowner checking something for themselves.
- An adult child or caregiver helping a parent (the senior's dignity and choices stay central; sharing only with the senior's consent).
- Other helpers (friend, neighbor).
Source: interview Step 1 roles in /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md.

## Guardrails (core of the PRD; every slice inherits these)
1. **Guide, never a diagnosis.** Coach gives information and questions to ask, not legal, medical, tax or financial advice. Every medical screen shows exactly: "Coach helps you prepare. Your doctor makes the diagnosis."
2. **Scam in progress pauses everything.** If the user says someone is asking for money, gift cards, bank details or secrecy right now, or money was already sent, the interview stops and shows the exit line plus the AARP Fraud Watch Network Helpline 877-908-3360 (slice 05). Danger to a person: "call 911", then stop coaching.
3. **Zero freelancing.** Every hard fact comes from a numbered case and its cited source. No source means "I can't verify this" plus the human route. No invented figures, prices or metrics.
4. **Safety first.** A ⚠️ (worst harm) case always ends with a named human referral, whatever the user's level. Levels are never a grade.
5. **Never collect** Social Security, Medicare, bank or card numbers, passwords or one-time codes. Store the least detail needed: categories and levels, not full transcripts, unless the user opts in with a clear delete option. No use of interview data for model training or advertising.
6. **AI labeling.** Coach says plainly that it is an AI, not a lawyer or adviser.
7. **Tone.** Warm, respectful, short sentences, plain words, no shame, no fear appeals ("Smart people check first").
8. **Mobile-first.** Design and verify at 390 px first, then 1280 px.
9. **Palette.** Navy #0d1b3e, sky #4facfe, mid blues #4a7de0 and #2b7bb9, surfaces #f3f7fd and #eef5ff, border #dde7f3. Green, gold and alert colors are status accents only, never page chrome.
10. **Separate lanes.** Coach is separate from My Briefing (Mark's personal lane), Pragvance B2B and HIE. No shared data, copy or code paths between them.
11. **Draft only.** No deploy, merge, publish, outbound message (reminders, texts, emails to users or trusted contacts), storing real user data, paid data license or case renumbering without Mark's explicit yes. Approvals route through Captain's card. Brand, approvals and stack defaults are in [../shared-core.md](../shared-core.md) and are not repeated here.

## Slice list
| # | Slice | Goal (one line) | Status (Dec 15, 2026) |
|---|---|---|---|
| 01 | [Content model and case library](01-content-model-case-library.md) | Store categories, topics, cases, flags and sources so every fact is sourced. | DRAFT. Content exists as research markdown only; no tables built. Q2, Q3, Q4 open. |
| 02 | [Dashboard and category browser UI](02-dashboard-category-browser-ui.md) | Mobile-first home, nested browser and interview start. | PROTOTYPE DONE (local, sample data). Two fixes open; real data not wired. |
| 03 | [Safety-first AI interview engine](03-ai-interview-engine.md) | Triage, route, level-check and personalise from sourced cases only. | DRAFT. Not started. Q1 open. |
| 04 | [Levels and progress tracking](04-levels-progress.md) | Track L1–L4 per category, earned by demonstration, shown in plain words. | DRAFT. Not started. Q4 open. |
| 05 | [Scam-in-progress emergency path](05-scam-emergency-path.md) | Pause everything and show the exit line plus AARP helpline. | DRAFT. Not started. |
| 06 | [Accounts, trusted contact and reminders](06-accounts-trusted-contact-reminders.md) | Optional account, yes/no trusted contact, opt-in reminders. | DRAFT. Not started. Q5 open; outbound needs Mark's yes. |
| 07 | [SEO/AEO public pages](07-seo-aeo-public-pages.md) | Public pages search and answer engines can read. | DRAFT. Not started; keyword research first. |
| 09 | [Car Accident & Scene Capture](09-car-accident-scene-capture.md) | Roadside capture after a car accident: safety first and scene video, insurance, driver and witness data, conversation and what to say, and a user-shared accident packet. Category 85, Worked Example #2. | DRAFT Dec 27, 2026. Docs only. |
| 10 | [Monetization & Affiliate Partner Map](10-monetization-affiliate-map.md) | Verified partner and affiliate programs by cluster, trust rules, and the attorney compliance rule. Not a build slice. | DRAFT Dec 27, 2026. Research note only. Updated later Dec 27 with Deep Dive's 14-cluster additions. |

## Open questions (recommended answer first; none decided)
- **Q1 Front door (slice 03).** Recommended: categories plus the AI interview are the front door on top of the capture spine; Health stays the template arena for capture. Alternative: keep capture as release 1 and add the interview later.
- **Q2 First categories to build (slice 01).** Recommended: C2 Scams, C3 Warning and prevention, C1 Trusts, wills and probate, and C8 Companies that seem trustworthy. Alternative: start with C5 Housing, the largest group at 17 cases.
- **Q3 Gap cases (slice 01).** Recommended: draft new cases in a separate file for non-phone scams and for trusted-professional and recovery scams. Alternative: ship with the current 74 cases and add later.
- **Q4 Showing levels (slice 04).** Recommended: plain encouraging words per category, no scores or grades. Alternative: keep levels internal and show only next steps.
- **Q5 Trusted contact and reminders (slice 06).** Recommended: coach helps name a trusted contact and offers a reminder every few weeks, but stores only yes/no and sends nothing until Mark approves outbound messaging and data storage. Alternative: leave both out of the first version.
- **Q6 Renumber trust cases 80–85 to 69–74 (slice 01).** Recommended: yes, renumber, because 69–79 are unused and it removes a gap in the library; it needs Mark's yes because it edits the cases file. Alternative: leave numbers as they are and treat 69–79 as reserved.
- **Q7 Relationship to app-coach/ (this README).** Recommended: keep `coach/` as the Guide layer and keep `app-coach/` as the capture spine, with a shared owner note on the three overlapping slices. Alternative: merge into one folder.
- **Q8 No-account guest mode (slice 06).** Recommended: allow a guest session that keeps nothing off the device. Alternative: require an account for the interview. (Not in the sources; my assumption, flagged ASSUMPTION A1.)

## Assumptions
- A1: Interview works without an account (local-first) because the plan favors local-first "where it fits". Needs Mark's answer (Q8).
- A2: Requirement IDs use the prefix CG- to avoid clashing with app-coach's CO- IDs.

## Non-goals
Diagnosing, legal or financial advice; sending anything to third parties; storing identity or payment numbers; billing; native iPhone capture (that stays in app-coach/); editing the cases file; anything under minutes-intel/.

## Sources (links, not copies)
- Plan: /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md
- Case library (cases 1–68 and 80–85; 69–79 unused): /workspace/research/coach-prd/coach-50-use-cases-2026-12-14.md
- Scam channels: /workspace/research/coach-prd/senior-scam-channels-2026-12-14.md
- Scam warnings: /workspace/research/coach-prd/senior-scam-warnings-2026-12-14.md
- Source audit: /workspace/research/coach-prd/source-audit-2026-12-14.md
- Cash vs insured prices: /workspace/research/coach-prd/cash-vs-insured-prices-2026-12-14.md
- Pet medical costs: /workspace/research/coach-prd/pet-medical-costs-2026-12-14.md
- Pet insurance deep dive: /workspace/research/coach-prd/pet-insurance-deep-dive-2026-12-14.md
- Earlier Coach PRD: [../app-coach/README.md](../app-coach/README.md)
- Prototype: Origin draft repo mark-stilwell/tmp-4e4d8d2b7ef5a3b5, branch cursor/coach-dashboard-face-c323, commit 56d7291 (local only)
