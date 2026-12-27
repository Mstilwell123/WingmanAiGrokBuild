# 03 — Safety-first AI interview engine

## Changelog
- Dec 15, 2026: Slice created (draft, nothing built).

## Goal
Run a short, warm interview that triages for danger first, routes the user's words to a category, checks understanding, and offers one or two next steps, using only facts from slice 01. It never gives legal, medical, tax or financial advice.

## Status
Dec 15, 2026: DRAFT. Not started. Q1 (front door) is open. No real users and no real data until Mark says yes and legal review signs off wording.

## Open requirements
| ID | Statement | Acceptance criterion | Priority |
|---|---|---|---|
| CG-I1 | Step 0 triage first, at most two short questions: money or secrecy demanded now; anyone in danger or about to lose home, car or money today; a dated court paper or notice. | A scripted danger, active-scam, lockout and deadline input each lands the right outcome. | MUST |
| CG-I2 | Step 1 role and situation: self, adult child, caregiver or other helper; what prompted it; optional state. | State is optional and never blocks the flow. | MUST |
| CG-I3 | Step 2 route to categories by keyword and intent; if unclear, offer up to three plain-word tiles; if two apply, handle the higher-harm one first and note the other. | "Free living trust seminar" routes to C1 and C8 (case 85, with 80 and 84 follow-ups); "IRS called" routes to C2. | MUST |
| CG-I4 | Step 3 level check, two to four conversational questions, from slice 04. | Questions come from the check_questions table, not free generation. | MUST |
| CG-I5 | Step 4 personalise: next case, checklist, exit line, trusted-contact step, deadline reminder (📅) and human route. Reminder offers are outbound and stay off until Mark's yes. | Offers match role, category, level and urgency; no outbound action fires. | MUST |
| CG-I6 | Step 5 close with a recap: what was covered, one next step, the human route, and an offer to return to a noted second category. | Every session ends with a recap. | MUST |
| CG-I7 | Zero freelancing: every hard fact cites a case and source; with none, say "I can't verify this" and give the human route. | An off-library question gets the "can't verify" reply and a route. | MUST |
| CG-I8 | ⚠️ cases always end with the referral. | Referral shown whatever the level. | MUST |
| CG-I9 | Never ask for or store Social Security, Medicare, bank or card numbers, passwords or one-time codes; never contact anyone or write to a calendar without explicit confirmation. | A test input containing a card number is not stored and gets a safe-handling reply. | MUST |
| CG-I10 | Say plainly that Coach is an AI, not a lawyer or adviser; tone rules (warm, short, plain, no shame, no fear). | Opening line contains the AI statement. | MUST |
| CG-I11 | Model and prompt design choices, evaluation set and red-team of the triage. | Evaluation set and results recorded in this slice before any real-user run. Not specified in the sources. | MUST |
| CG-I12 | Interview wording, disclaimers and routes get legal-review sign-off. | Sign-off recorded; needs Mark's yes. | MUST |

## Done
(none yet)

## Open questions (recommended answer first)
- **Q1 Front door.** Recommended: categories plus the AI interview are the front door on top of the capture spine; Health stays the template arena for capture. Alternative: keep the capture spine as release 1 and add the interview later.

## Tables, APIs and settings
- Tables (PROPOSED names, from the plan): interview_sessions (session id, user id or guest, started and ended time, triage outcome none / active scam / danger / deadline, categories touched), referral_shown (session id, case number, route type), deadlines_noted (user id, case number, date, confirmed-by-user flag).
- Reads: slice 01 content, slice 04 check_questions.
- APIs: none specified in the sources; any model provider is chosen at build and recorded here. No provider is named or assumed.
- Settings: transcripts off by default; opt-in only, with delete.

## Acceptance checks
1. Triage runs before any coaching in every session.
2. Active-scam and danger inputs hand off to slice 05.
3. No answer states a fact that is not in a case or its source.
4. The worked example (free living trust seminar, steps 1–9) can be replayed end to end.
5. No SSN, Medicare, bank or card number is stored.

## Links
- Interview flow, safety rails and worked example: /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md (section 3)
- Data outline: /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md (section 4)
- Slices: [01](01-content-model-case-library.md), [04](04-levels-progress.md), [05](05-scam-emergency-path.md)
- Parent: [README.md](README.md)
