# 04 — Levels and progress tracking

## Changelog
- Dec 15, 2026: Slice created (draft, nothing built).

## Goal
Track a level per category (L1 Aware, L2 Understands, L3 Can act, L4 Can protect others), earned by demonstrating it in the interview, so the app can personalise the next step. Show progress as plain encouraging words, never as a grade.

## Status
Dec 15, 2026: DRAFT. Not started. Q4 (showing levels) is open.

## Open requirements
| ID | Statement | Acceptance criterion | Priority |
|---|---|---|---|
| CG-L1 | Level per user per category, not one overall score. | A user can be L3 in C2 and L1 in C1 at once. | MUST |
| CG-L2 | A level is earned by demonstration (a check answer, a safe choice in a scenario, or the user's own exit line), never self-report alone. | A self-reported "I know this" does not raise a level. | MUST |
| CG-L3 | Levels can go down; a later confused answer triggers a gentle revisit. | A fixture answer lowers the level and starts the revisit. | MUST |
| CG-L4 | ⚠️ cases are never "passed" by quiz; the referral shows at any level. | L4 fixture on a ⚠️ case still shows the route. | MUST |
| CG-L5 | Check questions per category and level, with the target answer and case number (examples in the plan: gift cards and wires as payment, case 63/66/67/68; funding a living trust, case 85; notice versus court eviction, cases 56/58; Medicare call, case 65). | Each question has a target answer and a source case. | MUST |
| CG-L6 | Progress display in plain words per category (for example "You're getting good at spotting scam calls"). Blocked on Q4. | No number, score or grade appears. | MUST |
| CG-L7 | Store evidence note (which check was passed), not transcripts. | No transcript text in category_levels. | MUST |
| CG-L8 | Level 4 offers a short message to pass on (Templates A and B stay labeled untested drafts). | Offer appears at L4 only and is labeled draft. | SHOULD |

## Done
(none yet)

## Open questions (recommended answer first)
- **Q4 Showing levels to users.** Recommended: plain encouraging words per category, no scores or grades. Alternative: keep levels internal and show only next steps.

## Tables, APIs and settings
- Tables (PROPOSED names, from the plan): category_levels (user id, category id, level L1–L4, last assessed time, evidence note), topic_progress (user id, case numbers viewed, checklist items done), check_questions (category, level, question, target answer, case number).
- APIs: none specified in the sources.
- Settings: none.

## Acceptance checks
1. Levels are stored per category and change only on a demonstrated answer.
2. A level can drop and the revisit runs.
3. No screen shows a score or grade.
4. ⚠️ referral shows at every level.

## Links
- Levels table and assessment rules: /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md (section 2)
- Warning templates: /workspace/research/coach-prd/senior-scam-warnings-2026-12-14.md
- Slices: [01](01-content-model-case-library.md), [03](03-ai-interview-engine.md)
- Parent: [README.md](README.md)
