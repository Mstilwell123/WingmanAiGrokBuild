# Slice 08: Topic framework (80 primary categories, Medical worked example)

## Changelog
- Dec 16, 2026 (9:05 AM): Senior care named as Medical subtopic 3, so the set is complete. The top level is now 80 primary categories, with the hierarchy category > topics > subtopics or case cards. Medical is one category, and the other 79 are named placeholders. Medical sample page added as a draft preview.
- Dec 16, 2026: Created from Mark's call. Option 3 Airy Blue and White is the final palette, with the six-topic, three-subtopic card layout. Medical is the single worked example. Accessibility requirements added (WCAG AA contrast, minimum type sizes). The header bar shows the active topic name in white. Subtopic 1 is "Doctor visit" and subtopic 2 is "Health insurance".

## Goal
Give users a browsable hierarchy of 80 primary categories, each with topics and then subtopics or case cards, so that a plain request like "I have a medical appointment" lands in the right category. This slice defines Medical in full as the worked example. The other 79 primary categories are named placeholders until Mark details them.

## Status
Dec 16, 2026: DRAFT. Docs only, plus a local sample preview (/workspace/coach-sketch/medical-page.png). Nothing is built, no PR exists, and nothing is merged or deployed. The existing local prototype (branch cursor/coach-dashboard-face-c323) still uses the old navy palette and the old category set, so it needs a restyle in a later draft PR.

## Hierarchy
- **Level 1:** 80 primary categories.
- **Level 2:** topics within a category.
- **Level 3:** subtopics or case cards.
- **Medical** is primary category 1 and the worked example, with subtopics Doctor visit, Health insurance and Senior care (care home context). All three were named by Mark on Dec 16, 2026.
- **Categories 2–80** are named placeholders in the `categories` config, using status "placeholder". Earlier placeholder names (Scams C2, Warning and prevention C3, Trusts, wills and probate C1, Companies that seem trustworthy C8, Housing C5) carry over as candidates.

## Open requirements
| ID | Requirement | Acceptance | Priority |
|---|---|---|---|
| TF-1 | Home lists the 80 primary categories as cards in a grid (3 columns on desktop, 2 on tablet, 1 at 390px), with search or filter so no one has to scroll all 80. A category page shows the header bar, a breadcrumb (Home > Category), a Back link, and its topics or subtopics as tappable cards. | Screenshots at 1280, 768 and 390px show all 80 categories reachable and no clipping. Searching "medical" finds Medical. | MUST |
| TF-2 | Palette (Option 3 Airy Blue and White): header bar #4a7de0, accent and card top border #8cc4fb, cards #ffffff, page #f6f9fe, text #26324a, dividers #dbe6f5. No yellow, red, green or terracotta surfaces. | A style audit finds only these base colors. | MUST |
| TF-3 | The header bar text is white (#ffffff), and when the user drills into a topic the bar shows that topic's name. Drilled into Medical, it reads "Medical". | On the Medical view, the bar text equals "Medical" and its computed color is #ffffff. | MUST |
| TF-4 | Medical content: subtopic 1 is "Doctor visit", 2 is "Health insurance" and 3 is "Senior care" (care home context). Each is a tappable card. | The Medical page lists exactly these three, in this order, as tappable cards. | MUST |
| TF-8 | Placeholders: categories 2–80 exist in config with a name and status "placeholder". They show as cards but aren't detailed, and no routing goes to a placeholder. | The config count is 80, with exactly 1 live and 79 placeholder. Routing tests never return a placeholder. | MUST |
| TF-5 | Routing: an utterance such as "I have a medical appointment" is classified into the Medical lane only, and its default subtopic is "Doctor visit". It never routes to another lane, such as real estate or housing. If confidence is below threshold, ask one clarifying question instead of guessing. | A test set of at least 20 medical phrasings scores 100% Medical with 0 cross-lane hits. Ambiguous phrasings trigger the clarifying question. | MUST |
| TF-6 | Contrast (WCAG AA): body text, subtopic labels and card titles reach at least 4.5:1 against their actual background. Large text (24px or larger, or 18.66px or larger in bold) reaches at least 3:1. The header text on #4a7de0 and the text on white cards over the #f6f9fe page must each be measured, not assumed. | Each text element has a contrast ratio measured with a contrast checker and logged, and none fail. | MUST |
| TF-7 | Type sizes: nothing smaller than 14px (0.875rem), with body and subtopic rows at 16px (1rem) preferred. Card titles are at least 18px, and the header topic name is at least 24px bold. | A computed font-size audit at 390px and 1280px finds no text under 14px. | MUST |

## Done
(none yet)

## Tables, APIs and settings
- Settings: `categories` config (id, name, order, status: live or placeholder), with 80 rows. `topics` (category_id, order, name) and `subtopics` (topic_id or category_id, order, name, kind: subtopic or case_card).
- Routing: `route_intent(utterance) -> {topic_id, subtopic_id, confidence}`, using the interview engine in [slice 03](03-ai-interview-engine.md). Threshold setting `routing.min_confidence`.
- Design tokens: `--tf-header`, `--tf-accent`, `--tf-card`, `--tf-page`, `--tf-text`, `--tf-line`.
- Related slices: the category browser in [slice 02](02-dashboard-category-browser-ui.md) and the content model in [slice 01](01-content-model-case-library.md). The capture spine is in [app-coach/04 Health arena](../app-coach/04-health-arena-pack.md).

## Acceptance checks
1. "I have a medical appointment" routes to Medical, then Doctor visit, with 0 cross-lane hits across the test set.
2. At 390px, the Medical page shows Home > Medical, Back, the white "Medical" bar, and the Doctor visit, Health insurance and Senior care cards.
3. On the Medical view, the header bar reads "Medical" in white.
4. The contrast log shows every text element at 4.5:1 or better, or 3:1 or better for large text.
5. The font-size audit finds nothing under 14px.

## Open questions (recommended answer first)
- **Header color versus AA.** White on #4a7de0 measures 3.96:1. That passes only for large text, so the 24px bold topic name is fine, but any small header text fails. Recommended: darken the header to #3b6fd4, which measures 4.76:1, still periwinkle and passing AA at every size. Alternative: keep #4a7de0 and allow only text 24px or larger in the bar.
- **80 categories vs C1–C10.** The Coach Guide README groups its cases into 10 categories (C1–C10). Recommended: treat C1–C10 as candidate names among the 80 and keep their case numbers. Mark to confirm the list of 80.
- **Topic level for Medical.** Recommended: Medical goes straight from category to its three subtopics for now, with a topic level added when there's more content.
