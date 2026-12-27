# 05 — Scam-in-progress emergency path

## Changelog
- Dec 15, 2026: Slice created (draft, nothing built).

## Goal
When a user says a scam is happening now or money was already sent, stop everything else and show the exit line, "stop, don't send anything more", and the AARP Fraud Watch Network Helpline. The path is short, calm and works before any account or level exists.

## Status
Dec 15, 2026: DRAFT. Not started. A pause screen appeared in the prototype review on sample data; it is not this slice's implementation.

## Open requirements
| ID | Statement | Acceptance criterion | Priority |
|---|---|---|---|
| CG-E1 | Active scam (money, gift cards, bank details or secrecy demanded now, or money already sent) pauses the interview and any other screen flow. | From any screen, the trigger input opens the path and nothing else loads first. | MUST |
| CG-E2 | The path shows the exit line ("I don't do business on calls I didn't start." then hang up), "stop, don't send anything more", the trusted-contact step (the app suggests telling them; it contacts no one), and the AARP Fraud Watch Network Helpline 877-908-3360 as a tap-to-call. | All four elements appear above the fold at 390 px. | MUST |
| CG-E3 | If money was sent, suggest contacting the bank or payment company quickly and offer the FTC and IC3 reporting routes (cases 66 and 67 note the bank step; 63–68 name the reporting routes). | A "money sent" input adds the bank step and the report routes. | MUST |
| CG-E4 | Danger to a person: "If anyone is in danger, please call 911", then stop coaching. | Danger input shows 911 and no interview content. | MUST |
| CG-E5 | Lockout, shutoff or elder abuse in progress (cases 25, 57, 51) routes to legal aid, the police non-emergency line or 911, APS or the long-term care ombudsman. | Each of the three inputs shows its named routes. | MUST |
| CG-E6 | A deadline within days (📅) notes the date, suggests legal aid right away and continues gently. | Deadline input records an unconfirmed date and asks the user to confirm it. | SHOULD |
| CG-E7 | No shaming copy and no fear appeals on the path. | Copy review against the tone rules passes. | MUST |
| CG-E8 | Works with no account, no network-dependent content and no AI call for the first screen (the first screen is static). | First screen renders offline in a test. | SHOULD |
| CG-E9 | Verify the AARP number and routes before any real-user release. | Numbers re-checked on the day of release and dated in this slice. | MUST |

## Done
(none yet)

## Tables, APIs and settings
- Tables: writes triage outcome to interview_sessions and a row to referral_shown (slice 03). Nothing else; no scam content or numbers are stored.
- Content: path copy and routes come from slice 01 human_routes.
- APIs: none specified in the sources.
- Settings: none.

## Acceptance checks
1. An active-scam input from any screen opens the path first.
2. The exit line and the AARP number are visible without scrolling at 390 px.
3. A danger input shows 911 and stops coaching.
4. No outbound message or call is made by the app.
5. The path loads with no account.

## Links
- Triage outcomes: /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md (section 3, Step 0)
- Routes: /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md (Safety rails); cases 63–68 in /workspace/research/coach-prd/coach-50-use-cases-2026-12-14.md
- Warnings research (exit line, tone): /workspace/research/coach-prd/senior-scam-warnings-2026-12-14.md
- Slices: [01](01-content-model-case-library.md), [03](03-ai-interview-engine.md)
- Parent: [README.md](README.md)
