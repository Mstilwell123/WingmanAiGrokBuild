# 02 — Dashboard and category browser UI

## Changelog
- Dec 15, 2026: Slice created. Prototype recorded as Done (prototype). Two known fixes open.

## Goal
Give the user a mobile-first dashboard home, a nested category browser (for example Medical, then doctor's appointment, prescriptions, insurance) and an interview start screen, in the My Briefing-inspired navy and sky palette. It must feel calm and plain for older users and never read as a diagnosis.

## Status
Dec 15, 2026: PROTOTYPE DONE (local only, sample data). Real data is not wired, nothing is published, and a yes to put a preview online is waiting on Captain's card (WWB-52). Two fixes are open.

## Open requirements
| ID | Statement | Acceptance criterion | Priority |
|---|---|---|---|
| CG-U1 | Fix the clipped pill at the top of the phone home header. | At 390 px the pill is fully visible in a screenshot check. | MUST |
| CG-U2 | Fix the heavy black focus outline on the Health page H1. Keep a visible focus state that uses the palette. | Keyboard focus shows a visible palette-colored ring on the H1 and other focusables. | MUST |
| CG-U3 | Every medical screen shows exactly: "Coach helps you prepare. Your doctor makes the diagnosis." | Every C4 screen contains the line; a test fails if one lacks it. | MUST |
| CG-U4 | Wire the browser and cases to real content from slice 01 (replace sample data). | No sample or placeholder text on a screen reading from the store. | MUST |
| CG-U5 | Loading, empty, error and offline states on every list and detail screen. | Each state is reachable in a manual test at 390 px. | MUST |
| CG-U6 | Palette rule: navy #0d1b3e, sky #4facfe, mid blues #4a7de0 and #2b7bb9, surfaces #f3f7fd and #eef5ff, border #dde7f3; green, gold and alert colors only as status accents. | Style audit finds no accent color used as page chrome. | MUST |
| CG-U7 | ⚠️ cases show the human route on the case screen; 📅 cases show the date and a confirm prompt (no calendar write without confirmation). | A ⚠️ fixture hides no route; a 📅 fixture writes nothing without a tap. | MUST |
| CG-U8 | Plain-language and contrast review for older users (WCAG AA contrast SHOULD hold). | Contrast check passes on text and buttons at both sizes. | SHOULD |
| CG-U9 | Publish a private preview. | Needs Mark's yes via Captain (WWB-52); Vercel preview needs Mark to connect Vercel, otherwise a private Grok Build preview. | OUT UNTIL YES |

## Done
- (prototype, Dec 14–15, 2026) Dashboard home, nested category browser and interview start, all with sample data, on Origin draft repo mark-stilwell/tmp-4e4d8d2b7ef5a3b5, branch cursor/coach-dashboard-face-c323, commit 56d7291. Local only: no Vercel, no pull request, nothing published. Checked by screenshot at 390 px and 1280 px (home, Health, and an interview pause state); that is a visual check on sample data, not a test run.

## Open questions (recommended answer first)
- **Medical line on non-human care.** Recommended: use the exact line on C4 (Health, Medicare and insurance) and, on C7 (Pets), "Coach helps you prepare. Your vet makes the diagnosis." Alternative: leave C7 without the line. Not in the sources; Mark to confirm.

## Tables, APIs and settings
- Reads from slice 01 tables; writes none.
- Settings: palette tokens as named CSS variables (names to be set at build).
- Stack: Vercel is the shared default per [../shared-core.md](../shared-core.md); the prototype's own stack is not recorded here and is not verified.

## Acceptance checks
1. At 390 px and 1280 px, home, category browser and interview start render with no clipped header pill and no console errors.
2. Every C4 screen shows the exact medical line.
3. Keyboard focus is visible and palette-colored on every page.
4. A ⚠️ case shows a human route; a 📅 case asks before saving a date.
5. After each screenshot, a line-by-line comparison to this spec lists every mismatch before the slice is called done.

## Links
- Plan (categories and interview start): /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md
- Slice 01: [01-content-model-case-library.md](01-content-model-case-library.md)
- Palette source: mybriefing.us (display only; My Briefing stays a separate product)
- Prototype agent: https://cursor.com/agents/bc-8c67e117-2cc6-5412-86c9-dd0aae58c323
- Parent: [README.md](README.md)
