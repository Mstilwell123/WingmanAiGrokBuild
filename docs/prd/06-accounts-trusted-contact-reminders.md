# 06 — Accounts, trusted contact and reminders

## Changelog
- Dec 15, 2026: Slice created (draft, nothing built).

## Goal
Let a user optionally keep their role, state, own exit line and progress, and name a trusted contact, with the least data possible. Reminders and any outbound message stay off until Mark approves outbound messaging and data storage.

## Status
Dec 15, 2026: DRAFT. Not started. Q5 and Q8 are open. Storing any real user data needs Mark's yes and a privacy and legal review.

## Open requirements
| ID | Statement | Acceptance criterion | Priority |
|---|---|---|---|
| CG-A1 | Optional account: 18+ and managed sign-in per the closest shared rule ([../shared-core.md](../shared-core.md), consumer sign-in rules; ASSUMPTION A1, Mark to confirm they apply). | Sign-up requires an 18+ confirmation; passwords are never stored by the app. | MUST |
| CG-A2 | coach_profile: role, optional state, optional preferred name. | No field beyond these is collected. | MUST |
| CG-A3 | user_plan: the user's own exit line, and a yes/no flag that a trusted contact is named. Name or phone are stored only if the user explicitly chooses. | Default save stores yes/no only. | MUST |
| CG-A4 | Trusted-contact step: the coach helps the user name someone and suggests telling them; the app contacts no one. | Network trace shows no message sent. | MUST |
| CG-A5 | Reminders: an offer of a short positive refresher every few weeks. OFF until Mark approves outbound messaging. | Feature flag is off; no reminder code path can send. | MUST |
| CG-A6 | Caregiver and adult-child use: the senior's information is shared only with the senior's consent. | A share requires the senior's recorded consent. | MUST |
| CG-A7 | Delete and export on request; transcripts only on opt-in with a delete option. | Delete removes all rows for the user in a test. | MUST |
| CG-A8 | Guest mode: interview works with nothing stored off the device. Blocked on Q8. | Guest session leaves no server rows. | SHOULD |
| CG-A9 | Never collect SSN, Medicare, bank or card numbers, passwords or one-time codes. | Form validation rejects such fields. | MUST |

## Done
(none yet)

## Open questions (recommended answer first)
- **Q5 Trusted contact and reminders.** Recommended: help the user name a trusted contact and offer a reminder every few weeks, but store only yes/no and send nothing until Mark approves outbound messaging and data storage. Alternative: leave both out of the first version.
- **Q8 Guest mode.** Recommended: allow it, local-first. Alternative: require an account. (My assumption; not in the sources.)

## Tables, APIs and settings
- Tables (PROPOSED names, from the plan): coach_profile, user_plan. A reminders table is not in the plan and is added only if Q5 is approved.
- Auth provider: not chosen. Shared defaults are Neon or Supabase Postgres and Resend ([../shared-core.md](../shared-core.md)); the choice and its env var names are recorded here at build.
- Settings: reminders_enabled (default off); transcripts_opt_in (default off).
- No use of data for model training or advertising.

## Acceptance checks
1. A new account stores only role, optional state and the yes/no trusted-contact flag by default.
2. No outbound message is possible while reminders are off.
3. Account deletion removes every row for that user.
4. Another user cannot read any profile row (ownership check on every route).

## Links
- Data outline and privacy notes: /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md (section 4)
- Draft-only versus needs-yes list: /workspace/research/coach-prd/coach-app-categories-interview-plan-2026-12-14.md (section 5)
- Related earlier slice: [../app-coach/07-caregiver-sharing.md](../app-coach/07-caregiver-sharing.md) (overlap, see README Q7)
- Privacy and terms drafts: /workspace/prd/pragvance-privacy-policy-draft-2026-11-15.md, /workspace/prd/pragvance-terms-of-service-draft-2026-11-15.md (legal drafts, links only)
- Parent: [README.md](README.md)
