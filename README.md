# ENDY Companion — UI 0.1.2 / Character Core 0.3.0 (development draft)

UI 0.1.2 builds on UI 0.1.1, which integrates the standalone Expression Engine with the existing mock chat. Main UI remains a mock; the separate Conversation Engine diagnostic page has passed initial live conversation tests reported by the author. Character Core 0.3.0 is a personality revision for controlled testing.

The modules and test files are already in the repository. Serve the repository root over HTTP. The core file contains public fictional character data only. Private memories must be stored separately. No API credentials, model calls, or personal data belong here.

- `core/character.json`: identity, preferences, personality, behavior, evolution boundary, example tone and expression identifiers.
- `js/character-core.mjs`: schema checks, HTTP loader and system prompt builder. Invalid data fails explicitly; a future UI should catch the failure without affecting the generator.
- `tests/character-core.test.mjs`: run `node tests/character-core.test.mjs` (Node.js 22 tested).

Future browser module usage:

```js
import {loadCharacter, buildSystemPrompt} from './js/character-core.mjs';
const character = await loadCharacter();
const systemPrompt = buildSystemPrompt(character);
```

Serve via HTTP (GitHub Pages or a local server), not file:// for the fetch loader. The current mock chat is unchanged. The separate diagnostic page uses an experimental Perchance bridge adapter. No persistent memory or vision processing is implemented in Companion; example dialogue is not a response engine. The default prompt excludes visual appearance, examples and expression data to reduce context size. Include examples only if testing indicates they improve tone. Personality traits and artistic tastes are preliminary; validate with the author before fixing the character canon. Master Architecture 1.1 defines five independent creative applications. Companion is an optional transversal assistance layer, not a sixth creative application. Report this extension to Master Architecture before integration.

## Expression UI 0.1.1

- `core/expressions.json`: 18 available sticker filenames and legacy emoji aliases.
- `js/expression-engine.mjs`: manifest loader, validation and resolver.
- `js/expression-view.mjs`: DOM adapter for displaying stickers with emoji fallback, ignoring stale load/error events.
- `index.html`: non-blocking initialization; bar and panel share the latest expression. Failed module/manifest loading leaves the original emoji UI operational. Individual image failure preserves its mapped emoji.
- `tests/expression-view.test.mjs`: run `node tests/expression-view.test.mjs` to test the adapter with a DOM double.

Manual browser checks: open/close/pin the panel; cycle chat replies and demo reviews; confirm both avatars update; test narrow viewport and mobile keyboard; block remote sticker requests and verify fallback; block the manifest and verify the original emoji UI and demo controls. The 18 sticker assets are external to this repository; the mock UI exercises a subset of expressions. Demo texts are now available in Italian and English; this is not an AI language controller.

## UI 0.1.2

Larger unmasked stickers (56px bar, up to 112px panel desktop and 96px mobile, compact with reduced viewport height). Bottom bar and panel viewport calculations account for the increased height. Demo language defaults to Italian for an Italian browser locale and English otherwise, with an explicit Auto/Italiano/English selector and locally saved override. All new demo replies, status and demo labels use that selection; existing chat history is not translated. This does not detect message language or call an AI model. Browser and mobile validation pending.

## Character Core 0.3.0 — Personality & Social Dynamics

Preserves identity, visual canon, preferences, expression IDs and evolution boundaries. Separates personal and professional register, permits very short reactions, uses context-sensitive warmth and humor, and declines romantic dates without discouraging harmless mutual banter. No retention tactics, fabricated relationships or mandatory follow-up questions. Examples remain optional and excluded from the default prompt. Lore and relationships remain future modules. Test via [conversation-test.html](https://ndivia.github.io/endy-companion/conversation-test.html) after deployment and reload; start a fresh session to avoid carrying old personality responses into the comparison. Language consistency remains an open engine issue.

## Memory Lab 0.1.0

[Open Memory Lab](https://ndivia.github.io/endy-companion/memory-lab.html). Opt-in local IndexedDB archive, JSON backup/import merge, deletion, new-session controls, lexical retrieval of earlier original exchanges and context metrics. No history cap imposed by archive code; browser quotas apply. The existing bridge still accepts at most 10,000 characters per request and the existing parser retains reply validation limits. Earlier ephemeral test conversations are not migrated. Semantic indexing, automatic memory packages and native provider are future work. Local history is not encrypted or synced, and selected context is sent to Perchance. Run `node tests/context-engine.test.mjs` for pure retrieval checks; validate IndexedDB in a real browser. The previous chat page and main mock UI are unchanged.

## 3ND-RY Technical Assistance Unit — Lab 0.1.0

[Open 3ND-RY Lab](https://ndivia.github.io/endy-companion/android-lab.html). Independent deterministic technical assistant, no model calls, no credentials, no personal memory. Part of FRANKENDYSTEIN, not a seventh creative application. Source-grounded cards distinguish verified UI controls from planned architecture. Lexical matching, ambiguity selection and out-of-scope fallback. The lab only links to tools; it does not read their state, open an automatic popup or modify prompts. Italian first; some English aliases. Provisional inline robot icon. Run `node tests/android-engine.test.mjs`; browser and public target URLs still need validation. Main Companion and Image Studio unchanged.

## 3ND-RY Lab 0.2.0 — Behavioral firmware 0.1.0

Adds `js/android-behavior.mjs`, an eight-state deterministic presentation layer and rotating prewritten greetings, acknowledgements and limited informal sarcasm. Technical lookup and knowledge cards unchanged; repeat detection only for consecutive identical technical requests within 30 seconds; unsupported questions remain helpful, never invented. Sarcasm toggle and state preview are lab controls. Standby after 45 seconds. Two author-reviewed chibi reference portraits (friendly/sarcastic, resized 96 × 88 WebP previews) in `android/assets/`; six dedicated expressions are not yet illustrated. State text changes for all eight; portraits are reused until artwork exists. No AI, persistent social memory, or changes to main UI. Run `node tests/android-behavior.test.mjs` and the existing android-engine suite. Browser/deployment validation remains pending.

## Companion Integration Lab 0.1 — Master Architecture 1.1

[Open integration lab](https://ndivia.github.io/endy-companion/companion-integration-lab.html). Minimal optional dock, real deterministic 3ND-RY, simulated host context, read-only experimental message protocol; no Card payloads or writes. [Integration proposal](docs/COMPANION_INTEGRATION.md) for coordination with Master Architecture. KB 0.2.0 removes standalone Outfit, clarifies presentation poses vs narrative action, Vision text-only and Image slots/free prompt. Older UI source references are historical (Dec 6), not newly checked. The detailed android lab remains available. Run `node tests/companion-channel.test.mjs`. Browser layout, real iframe handshake, target origins, actual integration and cross-app conversation continuity pending. No changes to other Studio repos or the existing bridge.
