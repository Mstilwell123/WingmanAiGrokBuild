# Slice 09: Car Accident & Scene Capture (Worked Example #2)

## Changelog
- Dec 27, 2026 (10:45 AM): Folded in Mark's account of his wife's accident. Added one-tap Keep Camera Recording mode with a read-aloud cue (subtopic 1), calm grounding and anti-pressure coach cards plus a Call My Wingman / Trusted Contact button (subtopic 3), and a new After You Get Home phase with delayed-damage check and follow-up call log (CA-9). Draft only.
- Dec 27, 2026: Created from Mark's request after his wife was in a car accident on Dec 26, 2026 and needed to capture video of the scene, the conversation, and the data (insurance policy, phone numbers and more). Adds "Car Accident & Scene Capture" as category 85 in the Cars and Auto Insurance cluster, as Worked Example #2 alongside Medical. Draft only: docs, no repo change, no PR, nothing deployed.

## Goal
Help a driver, or a spouse or family member helping them, capture the scene, the people and the conversation right after a car accident, safely and in order. It turns that capture into one timestamped accident packet the user can choose to share with a spouse or trusted contact, their insurer, or an attorney.

## Status
Dec 27, 2026: DRAFT. Docs only. Nothing is built, no PR exists, and nothing is merged or deployed. Recording-consent wording and the "what to say" cards need legal review before any real-user release.

## Hierarchy
- **Category 85: Car Accident & Scene Capture.** Cluster: Cars and Auto Insurance. Status: Worked Example #2. Safety tag: High-Stakes / Urgent.
- **Subtopic 1: Scene Video & Safety First.**
  - First screen, before anything else: "Is anyone hurt? If anyone is hurt or in danger, call 911." Then a move-to-safety check (out of traffic, hazards on, safe spot).
  - Guided 60–90 second 360° video walkaround checklist, one large step at a time: wide view of the intersection or road; both vehicles' positions; all 4 sides of the damage; license plates; street signs and signals; skid marks and debris; weather and lighting.
  - Large tap targets (at least 48 × 48 px) for shaky hands and high adrenaline. Each step can be skipped and marked "couldn't get this".
  - **One-tap Keep Camera Recording mode**, offered right after the 911 / safety check. The user holds or aims the phone and keeps recording continuously through the walkaround and the exchange, without switching between photo, video and audio modes. The 7-step checklist stays lightly visible on screen, and each step can be ticked as it is covered. A visible recording indicator and a large Stop button stay on screen.
  - **Read-aloud cue** on screen, calm and clear: "I'm recording the scene for both of our insurance records." Saying it out loud keeps the recording open and transparent. The same consent rules as subtopic 3 apply to recording the conversation: if the other person objects, the user keeps filming the scene and vehicles and uses notes for what was said.
  - Why it matters: in Mark's account, his wife kept the camera recording through the whole process, and the other driver said on video that he was in the wrong (he over-corrected and hit the side of her car).
- **Subtopic 2: Insurance, Driver & Witness Data.**
  - Structured roadside fields: other driver's name and phone; driver's license photo and fields; insurance company and policy number photo and fields; vehicle make, model, plate and VIN; witness names and phone numbers; responding officer name, badge and case or report number; tow company name, phone and where the car went.
  - Photo of a card or document is preferred over typing; the user confirms the read-back fields.
  - Auto-timestamp on every item; optional GPS location stamp, off until the user turns it on.
  - Offline-first: everything saves on the device when roadside signal is weak, and syncs or exports once online. Nothing is uploaded without the user's action.
- **Subtopic 3: Conversation & What to Say.**
  - Optional audio or video conversation capture behind a clear, plain-English consent prompt: recording rules differ by state. Some states allow recording when one person in the conversation agrees; others require everyone to agree. The prompt asks the user to say out loud, "I'm recording this conversation, is that okay?" If the other person says no, or the user isn't sure, the app switches to quick voice or text notes made after the conversation. The app never suggests recording anyone secretly.
  - Plain-language coach cards, "What to say" and "What to avoid": stick to facts; don't admit fault at the scene; don't sign roadside waivers or releases; don't accept cash promises in place of a report; exchange information and get the report number.
  - **Calm grounding and anti-pressure coach cards**, for when the driver is shaken, panicked, or being belittled or rushed by the other driver. A short grounding line first ("Take a breath. You don't have to decide anything here."), then one card per pressure tactic:
    - Minimizing damage ("It's just a scratch / a $2 fix"): "I'm not estimating damage at the roadside; I'll have a shop look at it."
    - Pushing to skip insurance ("Let's just fix our own cars / don't call insurance"): "I always exchange insurance info so everything is documented cleanly."
    - Intimidation, rushing, or blame-shifting: "Let's stick to exchanging license and insurance details — we don't need to argue fault here."
  - **Call My Wingman / Trusted Contact** button at the top of the roadside flow, so the driver isn't alone in the moment. It opens the phone's dialer for a saved spouse, partner or trusted contact; the user places the call. The app itself sends nothing.
  - Why it matters: in Mark's account, his wife felt panicked and belittled at the scene while the other driver pressed her to treat it as a "$2.00 fix."
  - One-tap **Build Accident Packet**: a clean timestamped summary plus photos, video and policy details, ready to share with a spouse or trusted contact, the insurer, or an attorney. Built and shared only when the user taps; never auto-sent.

## After You Get Home (phase after the roadside flow)
- **Delayed-damage check:** once safely home, a prompted checklist to inspect moving parts and panels calmly: door handles, doors, panel alignment, lights, and leaks. Add timestamped follow-up photos and videos to the same incident packet.
- **Follow-up call / message log:** record the date, time and a summary, plus screenshots or notes, if the other driver later changes their story or pushes to avoid insurance. These entries go into the same Accident Packet for the insurer.
- Why it matters: in Mark's account, the broken door handle fell off in his hand at home, far more than a "$2.00 fix." When Mark called the other driver afterward, the driver changed his story, tried to blame Mark's wife, and said they should fix their own car and not involve insurance.

## Open requirements
| ID | Requirement | Acceptance | Priority |
|---|---|---|---|
| CA-1 | Category 85 "Car Accident & Scene Capture" appears in the Cars and Auto Insurance cluster, status Worked Example #2, with exactly three subtopics in order: Scene Video & Safety First, Insurance, Driver & Witness Data, Conversation & What to Say. | The category page lists exactly these three, in this order, as tappable cards, and searching "accident" finds it. | MUST |
| CA-2 | Safety first: the first screen asks whether anyone is hurt and shows "call 911" before any capture step, plus the move-to-safety check. | Opening the category always shows the injury check first; choosing "someone is hurt" shows the 911 prompt before capture. | MUST |
| CA-3 | Guided 60–90 second walkaround with the 7 checklist steps (wide view, vehicle positions, all 4 sides of damage, plates, signs and signals, skid marks and debris, weather and lighting), each skippable, with tap targets of at least 48 × 48 px. | All 7 steps appear in order; every control measures at least 48 × 48 px at 360 and 390 px. | MUST |
| CA-4 | Roadside data capture for the other driver, license, insurance company and policy number, vehicle details and VIN, witnesses, officer and case number, and tow company, with photo capture and user-confirmed fields, auto-timestamps and an optional GPS stamp that is off by default. | A test entry saves every field with a timestamp; GPS is absent unless the user turns it on. | MUST |
| CA-5 | Offline-first: capture, photos and notes save on the device with no signal, and sync or export only when online and the user chooses. | In an offline test, every capture saves and is still there after reload; nothing uploads until the user acts. | MUST |
| CA-6 | Conversation capture is optional and starts only after the plain-English consent prompt (one-party vs all-party rules vary by state; announce the recording). If consent isn't given, offer voice or text notes after the conversation. No covert-recording guidance anywhere. | Recording cannot start before the prompt is acknowledged; declining routes to notes; copy review finds no suggestion to record secretly. | MUST |
| CA-7 | "What to say / What to avoid" coach cards and one-tap Build Accident Packet (timestamped summary, photos, video, policy details). Sharing is user-triggered only. | Packet builds only on tap; network trace shows nothing sent without a user share action. | MUST |
| CA-9 | After You Get Home: a prompted delayed-damage checklist (handles, doors, alignment, lights, leaks) with timestamped follow-up photos and videos, plus a follow-up call / message log (date, time, summary, screenshots or notes) for later story changes or pressure to avoid insurance. All bundled into the same Accident Packet. | From a saved incident, the home checklist and log can be added later; each entry carries a timestamp; the rebuilt packet includes the follow-up photos, videos and log entries. | MUST |
| CA-10 | One-tap Keep Camera Recording mode right after the safety check: continuous recording through the walkaround and exchange, 7-step checklist lightly visible, recording indicator, large Stop button, and the read-aloud cue "I'm recording the scene for both of our insurance records." | One tap starts continuous recording after the safety check; the checklist stays visible; the cue is readable at 360 and 390 px; no mode switching is needed. | MUST |
| CA-11 | Calm grounding and anti-pressure coach cards for the three tactics (minimizing damage, skipping insurance, intimidation or blame-shifting), each with its response line, plus a Call My Wingman / Trusted Contact button at the top of the roadside flow that opens the dialer for a saved contact. | Each tactic card shows its exact response line; the trusted-contact button is visible at the top at 390 px and opens the dialer; the app sends nothing on its own. | MUST |
| CA-8 | Guardrails and design: every screen shows "WingmanAI is an AI coach, not a lawyer, insurer, or emergency dispatcher — call 911 first if anyone is hurt." No runtime Exa calls. Airy Blue & White palette (#3b6fd4 / #4a7de0 header, #8cc4fb accent, #ffffff cards, #f6f9fe page, #26324a text, #dbe6f5 lines). Body at least 16 px, card titles at least 18 px, 0 px horizontal overflow at 360 and 390 px. Automatic claim filing, insurer submission, or legal advice. | Copy, style, font-size and overflow audits pass; no Exa key or call in runtime code; no claim is filed or advice given. | MUST (last item OUT-OF-SCOPE) |

## Done
(none yet)

## Tables, APIs and settings
- `accident_events` (id, user_id or guest device id, created_at, state optional, injury_check answer, location_stamp optional).
- `accident_media` (id, event_id, kind: scene_video | photo | conversation_audio | conversation_video, checklist_step, captured_at, local_uri, synced_at).
- `accident_parties` (id, event_id, role: other_driver | witness | officer | tow, name, phone, license fields, insurer, policy number, vehicle make/model/plate/VIN, badge, case number, captured_at).
- `accident_notes` (id, event_id, kind: voice | text, body, created_at).
- `accident_packets` (id, event_id, built_at, shared_at nullable, shared_to label).
- `accident_followups` (id, event_id, kind: damage_check | followup_contact, item or contact summary, occurred_at, notes, media ids, created_at).
- `accident_media.kind` adds continuous_video and followup_photo | followup_video.
- Trusted contact for Call My Wingman: a phone number saved on the device by the user (slice 06 keeps only a yes/no flag server-side).
- Device APIs (browser): camera and microphone capture, local storage for offline-first (for example IndexedDB), optional geolocation only after opt-in. Exact libraries are chosen at build and not decided here.
- Settings: `accident.gps_stamp_enabled` (default off), `accident.conversation_capture_enabled` (default off until consent prompt), `accident.retention_days` (to be set with Mark).
- Related: topic framework [slice 08](08-topic-framework-medical.md), category browser [slice 02](02-dashboard-category-browser-ui.md), trusted contact [slice 06](06-accounts-trusted-contact-reminders.md), master list [80-categories-master.md](80-categories-master.md).

## Acceptance checks
1. Opening Car Accident & Scene Capture shows the injury and 911 check first, then the three subtopics in order.
2. The walkaround shows all 7 steps, and every tap target is at least 48 × 48 px at 360 and 390 px.
3. With the network off, scene video, photos and data fields save on the device and survive a reload; nothing uploads until the user acts.
4. Conversation recording cannot start until the consent prompt is acknowledged, and declining leads to after-the-fact notes.
5. Build Accident Packet creates a timestamped summary only on tap, and nothing is shared without a user share action. Screenshots at 390×844, 360×800, 390×844 at 150% text and 1440×900 show 0 px horizontal overflow and the palette only.
6. After the safety check, one tap starts Keep Camera Recording; recording continues through the walkaround with the checklist visible and the read-aloud cue on screen.
7. The three anti-pressure cards show their response lines, and Call My Wingman at the top of the roadside flow opens the dialer for the saved contact.
8. Later, at home, the delayed-damage checklist and a follow-up call log entry can be added to the same incident, and the rebuilt packet includes them.

## Open questions (recommended answer first)
- **Where it sits in the list.** Recommended: category 85 inside the Cars and Auto Insurance cluster, so drivers find it with the other car categories and no existing numbers change. Alternative: a new 15th cluster.
- **Storing license and policy details.** Recommended: keep accident captures on the device by default, with sync only if the user turns it on, because they include other people's license and policy details. Alternative: sync to the account automatically. Needs Mark's answer because the overview guardrail says never collect identity numbers; here the user records the other driver's details for their own claim.
- **Retention.** Recommended: keep each accident event until the user deletes it, with a reminder to export the packet. Alternative: auto-delete after a set number of days.
- **Continuous recording and consent.** Recommended: Keep Camera Recording shows the read-aloud cue and a visible recording indicator, and follows the same consent rules as conversation capture. Alternative: limit continuous mode to filming vehicles and the scene. Include in the legal review.
- **Legal review.** Recommended: have the consent prompt and "what to say" cards reviewed by a lawyer before real users see them. Alternative: ship them labeled "general information" in a private preview only.
