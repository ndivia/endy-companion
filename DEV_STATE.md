# ENDY Companion — Development State

**Last verified:** 2026-12-04  
**Repository:** [ndivia/endy-companion](https://github.com/ndivia/endy-companion)  
**Branch:** `main`  
**Development continuation:** [ENDY] Companion — 02

This file is the persistent handoff for development across conversations. It records verified repository state, not a release announcement. The source files and README remain authoritative.

## 1. Current state

| Component | State |
| --- | --- |
| Companion UI 0.1.2 | Source integration committed; sticker rendering in both avatars, emoji fallback, existing simulated studio and mock chat; larger avatars and bilingual demo; browser and deployment validation pending |
| Character Core 0.3.0 | Personality & Social Dynamics revision; schema v1 and canon preserved; live comparison pending |
| Character Core loader and prompt builder | Present as an independent ES module |
| Character Core tests | PASS on Node.js 22.16.0, 2026-12-04 |
| Expression Engine 0.1.0 | Standalone manifest, resolver and tests added; tests PASS on Node.js 22.16.0; integrated in UI 0.1.1; browser validation pending |
| Conversation Engine 0.1.0 | Standalone prototype with bounded session context and structured response parsing; Perchance bridge adapter and separate diagnostic page; initial live conversation passed (author report); broader validation pending |
| Persistent memory and vision processing | Not implemented |

## 2. Verified repository structure

```text
endy-companion/
├── README.md
├── DEV_STATE.md
├── index.html
├── conversation-test.html
├── core/
│   ├── character.json
│   └── expressions.json
├── js/
│   ├── character-core.mjs
│   ├── expression-engine.mjs
│   ├── expression-view.mjs
│   ├── conversation-engine.mjs
│   └── perchance-provider.mjs
└── tests/
    ├── character-core.test.mjs
    ├── expression-engine.test.mjs
    ├── expression-view.test.mjs
    └── conversation-engine.test.mjs
```

The original source files were confirmed on main; the expression manifest, resolver and tests were added in the Expression Engine checkpoint. The core directory already exists. Do not recreate or overwrite existing files unnecessarily.

## 3. Established architecture and boundaries

- Companion is an optional transversal appendage to ENDY Image Studio, not a mandatory seventh creative application. Report its extension to Master Architecture before integration.
- The six core creative applications remain independent. Companion failures must not break the generator.
- Keep the character data, UI and future conversation, expression and memory components modular.
- Character Core holds public fictional identity, preferences, personality, behavior, evolution boundaries, tone examples and expression identifiers.
- Personality and artistic taste are provisional until validated by the author. Preserve the established visual canon and distinguish stable identity from adaptable user-specific state.
- User-specific memories must remain separate from the public character file. Never store personal data or API credentials in public source files.
- Keep the character recognizable and capable of casual conversation as well as studio guidance. Perchance is the image generator, not a second conversational agent.
- Tone examples are illustrative, not canned responses. The default system prompt omits visual appearance, examples and expression data to reduce context size.
- No AI provider, paid API commitment or hosting expansion has been approved in this handoff.

## 4. Character Core interface and validation

```js
import { loadCharacter, buildSystemPrompt } from './js/character-core.mjs';
const character = await loadCharacter();
const systemPrompt = buildSystemPrompt(character);
```

Serve over HTTP (GitHub Pages or a local server); the loader is not intended for file://. Invalid data fails explicitly and future UI integration must handle that failure gracefully.

Run the existing tests from the repository root:

```sh
node tests/character-core.test.mjs
```

The README reports testing with Node.js 22. Test coverage includes schema validation, invalid input, loader success/failure, concise prompt, optional examples and omission of the visual canon. Both Character Core and Expression Engine Node test suites passed on Node.js 22.16.0. Local copies of all six tested source/config/test files matched the corresponding Git blob hashes at commit 8e0d5cd1bdc32ecea9e6df4fbdad07c0273fcaa8. The historical Character Core 0.2.0 default prompt was 3226 characters. The revised 0.3.0 prompt is 4182 characters. Browser/deployment and remote sticker rendering remain untested.

## 5. Exact restart point

Next development topic: **Memory Lab 0.1.0 browser validation, then semantic retrieval and native provider feasibility**, then Conversation Engine robustness and UI integration.

1. Confirm visual classification of the 18 assets in [ENDY Character Studio](https://github.com/ndivia/endy-character-studio/tree/main/stickers). Filenames were verified, but visual interpretation is provisional. No source assets were renamed.
2. Both `node tests/expression-engine.test.mjs` and `node tests/character-core.test.mjs` passed. Review the manifest and confirm the provisional alias mapping.
3. Expression Engine source integration is complete. Module/manifest failure preserves the original emoji UI; individual image failure preserves the resolved emoji. No inference from conversation text is implemented.
4. Validate UI 0.1.2 in a real browser (including Italian/English selector and larger avatars): open/close/pin, chat and review cycles, synchronized avatars, keyboard/mobile layout, blocked sticker requests and blocked manifest. Confirm the deployment before treating UI 0.1.2 as validated.
5. Integrate Character Core into the UI only after the standalone UI release is validated, following README guidance.
6. Initial live Conversation Engine test passed according to the author. Before integration, test topic changes, English/auto mode, session reset, connection failures, timeout and malformed responses; execute the outstanding automated suite. Perchance is the experimental provider, not an exclusive commitment.

The nine existing Character Core expression identifiers are `smirk`, `thinking`, `smile`, `rolling-eyes`, `neutral`, `excited`, `embarrassed`, `amused`, and `serious`. The new manifest maps all nine identifiers and their legacy emojis to available sticker filenames. Neutral/serious → emotionless; smile/excited → enjoy; rolling-eyes → lookup; embarrassed → very-embarrassed (original filename very_embarassed.png). These semantic choices are provisional.

## 6. Open issues

- Recover any remaining design decisions from the preceding development conversation as needed; the full history was not available at this checkpoint.
- Verify sticker visuals and mapping; all 18 filenames were confirmed. Check real runtime image loading and fallback; the current demo exercises a subset.
- Language consistency: author reports responses approximately 75% English and 25% Italian. UI 0.1.1 contained fixed English responses. UI 0.1.2 adds Italian and English demo translations with a browser-locale default and explicit override. The standalone Conversation Engine now provides language instructions and validates explicit language tags. The first live Italian exchange was coherent, but an extended Italian dialogue produced one unsolicited English reply. Investigate language mode, returned language tag versus actual reply text, and stronger language consistency; automatic switching and English still need testing.
- Validate the Character Core draft with the author.
- Rerun tests after further changes and check the UI on desktop and mobile before claiming a release.
- Record the Companion extension in Master Architecture before integration.
- Decide future provider, privacy, memory storage and integration details separately.

## 7. Handoff maintenance

Update this file after each significant development milestone, including actual files changed, relevant version or commit, test results (or explicitly not run), architectural decisions, unresolved issues and the exact next step. Distinguish planned work from committed code and deployed/tested functionality. Never include secrets or private user memories.

When a development conversation reaches its length limit, start the next numbered Companion conversation within the PERCHANCE project and read this file, README and the relevant source files before changing code.

### Checkpoint log

- **2026-12-04 — Companion 02:** recovered the repository state after the previous conversation reached its length limit. Confirmed UI 0.1.0 and Character Core 0.2.0 draft files on main. Created this handoff; no application code changes or fresh test execution.

- **2026-12-04 — Expression Engine 0.1.0:** verified 18 sticker filenames; added versioned manifest, independent resolver and test suite. External assets reference the Character Studio main branch; no images copied or renamed. Semantic mapping based on filenames, not visual inspection. No application UI changes; Node tests not yet executed at this checkpoint.

- **2026-12-04 — Test verification:** both standalone Node suites passed using local copies with Git blob hashes identical to the six committed files. Direct network access from the test runtime was unavailable; live image retrieval and browser integration were not tested.

- **2026-12-04 — UI 0.1.1:** integrated the Expression Engine into the bar and panel avatars via asynchronous dynamic imports. Added a standalone DOM adapter and test suite; retained original demo English text, controls and viewport logic. Module/manifest failure preserves original emoji; failed image loads preserve mapped emoji; stale image events cannot replace a newer expression. No Character Core integration, provider selection, memory changes or asset renaming. Local Node.js 22.16.0 adapter test passed with a DOM double; Git blob hashes will be checked against the tested copies (adapter 8f93b38baa07c8d390de0163753bf4fc992ecd1f, test 9d1f2b97ecb6b414aa02d912b7301e0407ceb31e). Real-browser and deployment validation remain pending.

- **2026-12-04 — UI 0.1.2:** author confirmed stickers are visible but too small and demo replies are English-only. Increased bar sticker to 56px and panel sticker to up to 112px desktop / 96px mobile, removed circular masking, adjusted available panel height and added Italian/English localization with browser-locale default and local override. Existing chat history remains unchanged. No AI, Character Core integration or new provider. Translation key parity checked; inline JavaScript syntax check: PASS. Live rendering and mobile keyboard layout still need validation.

- **2026-12-04 — Conversation Engine 0.1.0:** author accepted UI 0.1.2 sticker size as usable (visual refinements remain) and confirmed Italian mock replies. Added a standalone conversation engine using Character Core, up to 8 successful user/assistant turns in RAM with a 10,000-character instruction cap, JSON parsing, explicit/auto language instructions and expression fallback. Added a Perchance adapter based on the Vision Bridge client protocol, origin/source/session/request-ID checks, timeouts, one request at a time, rejection of explicitly marked mock responses, no automatic retries. Added separate `conversation-test.html`; main UI and Vision Studio are unchanged. Test suite authored; execution and real Perchance connection not yet verified. Live test: open the diagnostic page, connect via explicit popup, activate the bridge, send an Italian greeting and follow-up, verify relevance, language, expression and elapsed time. Bridge compatibility with Companion origin and actual provider availability remain open. No credentials, persistent conversation storage or paid API commitment.

- **2026-12-04 — First live conversation validation:** author reported three coherent Italian exchanges on the diagnostic page, with character preferences reflected naturally, accurate recall of the preceding user message, and appropriate visual expressions. Initial live smoke test passed by author report; latency was not supplied. No raw personal conversation retained in this public file. Observe possible overemphasis on the studio in ordinary dialogue. The eight-turn in-memory history and instruction budget are unchanged; no persistent memory, broad language validation, failure-path validation or automated suite execution is claimed. Next: robustness checks, then integrate the real engine into the main Companion UI without introducing simulated replies on provider failure.

- **2026-12-04 — Extended live dialogue (author report):** 12 user/assistant exchanges showed relevant responses, short-term contextual continuity, recognizable character traits, sarcasm and recognition of an indirect self-reference. One unsolicited English response occurred in an otherwise Italian dialogue. Qualitative issues: excessive studio references, verbose answers to casual turns, unsolicited advice and frequent follow-up questions. Suggested next experiment: distinguish casual conversation from studio assistance; allow concise replies, humor without a lecture, and no obligatory follow-up; strengthen language continuity while preserving intentional switching. No character or engine code changed. The actual language selector setting, model language tags, response times and longer-term recall were not supplied. No raw dialogue or personal details recorded.

- **2026-12-04 — Extended personality evaluation (30 exchanges, author-provided transcript):** sustained discussion and character facts were recognizable, with one unsolicited English reply earlier in the session. Main qualitative issues: professional identity dominates casual dialogue; playful ambiguity and compliments are often overanalyzed; excessive advice, follow-up questions and verbosity; warmth is underrepresented. The user explicitly clarified the desired reaction during the later conversation, so later turns are not a fully unprompted baseline. The model also generated unverified fictional details about living arrangements, acquaintances and preferences. Proposed Character Core 0.3.0 goals: distinguish character identity from professional role; adapt reply length and register to conversational intent; use natural humor and warmth without compulsory teasing, advice or questions; distinguish canonical lore from provisional improvisation; preserve transparency about fictional AI nature without repetitive disclaimers. Consider a separate character relationship/lore module rather than expanding the core indiscriminately. No raw dialogue or personal details retained. No application code changes; language handling, longer-context recall and persistent memory remain open.

- **2026-12-04 — Character Core 0.3.0 / Personality & Social Dynamics:** author clarified that playful banter is welcome, but Endy does not accept dates; one-word and one-line reactions are desirable when appropriate. Revised `core/character.json` only for runtime behavior; unchanged identity, visual canon, preferences, evolution and expression identifiers, schema v1. Explicitly separates studio expertise from casual conversation, proportionate response length, warmth, self-irony, optional questions, non-manipulative playful boundaries and unknown lore. Optional examples expanded, still excluded from default prompt. README and handoff updated. JS runtime smoke checks using fetched source: schema and preserved canon PASS; default prompt 4182 characters (previous 3226); ten maximum-length simulated turns stayed within bridge limit (max 9737); eight-turn retained history and ellipsis reply PASS. Not a full Node test-suite run or live inference test. Main UI, provider, language detection, memory and lore remain unchanged. Reload diagnostic page and begin a fresh conversation after deployment to compare behavior without prior-session contamination.

- **2026-12-04 — Quality-first architecture decision (author approved):** conversational coherence and memory continuity take precedence over premature resource optimization. The prototype's eight-turn history and character-count limits (1,500 user, 1,800 reply, 10,000 instruction) are temporary, not product requirements. Preserve complete user-authorized conversation history separately from the inference context, with export/import/delete controls and no private data in GitHub. Investigate IndexedDB for local persistence; storage quotas and origin isolation must be handled. Context assembly should use measured provider token capacity, preserve the current user request and character identity, select relevant older memories and recent dialogue, and avoid silent truncation. No automatic deletion solely to fit an inference window. Native Perchance execution is the next experiment; retain the working bridge as fallback and keep provider interface replaceable. Native plugin availability is documented at https://perchance.org/ai-text-plugin; community reports of 6,976 input tokens / 1,024 output tokens are provisional, not verified runtime capabilities. Compare equivalent requests and instrument elapsed time before attributing latency to the bridge. No runtime code changed or live native test executed. No new hosting or paid API commitment. Next: isolated Perchance test with native plugin, verify module loading, generation output and provider metadata/token counting if available; then context manager and durable storage with explicit user controls.

- **2026-12-04 — Character Core 0.3.0 live behavior sample (author report, 20 exchanges):** the playful conversation stayed largely outside the studio role, with shorter replies, warmth, teasing and a canonical reference to Boss. It also exposed repeated sentence openings and emoji clusters, excessive accommodation after stated boundaries, one unsolicited English opening and inconsistent grammatical gender. This sample differs in topic from the 0.2.0 dialogue, so changes cannot be attributed solely to the revision. Future tuning: maintain stated boundaries without escalating or moralizing, vary response length and register, avoid redundant textual emoji when an expression is already selected, and avoid guessing user gender. Keep warmth non-possessive and avoid claims of genuine human attachment. No raw transcript or personal details retained. No runtime changes; native provider feasibility, language handling and memory architecture remain separate workstreams.

- **2026-12-04 — Extended 0.3.0 dialogue evaluation (49 assistant replies, author-provided sample):** counted 26 replies containing the nail-polish emoji, 23 containing eye-roll emoji, and 23 beginning with 'Ma '. Author welcomes expressive emojis but dislikes stereotyped repetition. Canon clarification: Endy avoids physical contact and affectionate physical gestures, does not yield to insistence, is embarrassed by sincere compliments and tends to deflect them, accepts playful compliments playfully; embarrassment and pouting are distinctive. The model failed to reconnect a much earlier playful association involving Boss (consistent with the temporary bounded context), struggled to resolve a recent reference to an older film despite surrounding discussion (contextual reasoning issue; exact prompt not captured), generated malformed phrases and an incorrect attribution, made overly defensive replies, and showed possible agreement bias on subjective opinions. It also switched from playful banter to cinema discussion successfully, retaining some independent criticism. Future work: instrument actual transmitted context, provider token capacity and response language; preserve full history and retrieve shared associations; test reference resolution independently from memory; reduce repetitive style without banning emojis; preserve stable social boundaries and intellectual humility. Do not equate retrieval improvements with guaranteed reasoning improvements. No raw dialogue or private details retained. No runtime changes; native provider and Context/Memory Engine remain the next technical priorities.

- **2026-12-04 — Memory Lab 0.1.0:** isolated prototype `memory-lab.html`, `js/memory-store.mjs`, `js/context-engine.mjs`, `js/memory-lab.mjs`, `tests/context-engine.test.mjs`. Opt-in IndexedDB archive stores user requests before generation and completed replies or failure state, independently of inference context. Backup JSON export/import merge (existing IDs win), explicit delete, new session retains prior archive. Lexical retrieval of original exchanges with IDF weighting, recent-history allocation and transport-budget checks; no automatic deletion, no eight-turn archive cap. Current Perchance adapter and 10,000-character transport cap retained, existing response parser limits remain. No embeddings, automatic semantic packages, native provider or migration of earlier ephemeral chat history yet. Runtime smoke test of pure functions with 61 synthetic records recovered a distant reference within 1,500-character budget without modifying archive; backup validation and JS syntax checks passed for tested paths. IndexedDB, actual browser flow and real model recall not yet tested. No private data committed. Next: test reload, import/export/delete, long conversation recall and cross-session retrieval; then optional local multilingual embeddings and explicit memory packages, measure native provider capacity.

- **2026-12-04 — Memory Lab first browser session (author-provided backup):** inspected exported `endy-memory-v1` JSON: 10 complete records, 10 unique IDs, one session, no failed or pending records, all replies tagged Italian. Confirms successful conversation and export for this sample; reload persistence, cross-session retrieval and import/delete still require testing. Qualitatively concise and less repetitive replies, no textual emoji in this sample, occasional agreement bias and grammatical gender correction. Export does not include expression IDs or context retrieval diagnostics, so these cannot be evaluated from the backup alone. No transcript or user-specific facts committed. No runtime changes.

- **2026-12-04 — Memory Lab follow-up backup (author-provided):** 20 complete records with unique IDs across three sessions (10/5/5), all tagged Italian, including the original ten records. Archive continuity across session IDs and export verified from backup; whether the browser was fully restarted without import is not independently established. Generic cross-session recall queries produced evasive or non-recalling replies. A later cue elicited one correct fact from the first session; another relevant preference was omitted. The backup does not record exact assembled prompts, selected memory IDs or scores, so cannot distinguish retrieval miss from model failure in individual turns. Next: implement provider-independent structured memory packages, recent cross-session continuity and multilingual semantic retrieval, with diagnostics and tests for underspecified recall requests. Keep original archive unchanged; no raw transcript or personal facts committed. No runtime code changed.

- **Memory Lab third backup / fourth session (author-provided):** inspected JSON locally: 26 unique complete records in four sessions (10/5/5/6), no duplicate IDs or incomplete records. All language tags Italian, although a new response includes an English phrase; tags alone do not prove language consistency. Latest session recalls one older preference and a shared joke, omits another preference, and fails to consistently apply a later correction to grammatical gender. Defensive replies exacerbate retrieval failures. Next iteration should distinguish user assertions from model-generated statements, preserve source IDs and chronology, prioritize explicit corrections over older conflicting references, provide a compact cross-session continuity block, and log selected memory IDs and context statistics locally. Semantic retrieval alone cannot guarantee correct interpretation. No raw dialogue or user-specific facts committed. No runtime changes; actual selected context is unavailable for this sample.

- **2026-12-04 — Project Frankenstein / first Cloudflare Playground sample:** author requires zero operating cost, no paid API, no personal machine running as a server. Author created a Cloudflare account and supplied dashboard screenshots and four conversational replies from the proposed Qwen benchmark. Exact selected model ID and account plan were not independently verified. Preliminary qualitative observations: fluent Italian, creative humor and richer narrative voice; excessive elaboration, invented domestic situations, misinterpretation of an ambiguous technical remark, and agreement bias. Simplified character prompt differs from Perchance production prompt, so this is not a controlled comparison. No memory, latency, context capacity, quota or API integration tested. Next: benchmark exact model ID with identical Character Core and conversation tasks, including episodic recall and structured memory extraction; verify Free plan and eligible model before connecting a Worker. No raw dialogue, secrets or private information committed. No paid services authorized or runtime changes.

- **2026-12-04 — Project Frankenstein / second Cloudflare Playground dialogue:** author supplied a fresh ten-reply conversation using the simplified persona prompt. Qualitative observations: fluent Italian, creative phrasing, continuity of spontaneously invented fictional biography, and some resistance to provocation; excessive elaboration, repetitive use of a canonical pet (explicit name in five of ten replies), invented residence/occupation/lifestyle, defensive interpretation of teasing, and weak distinction between provisional fiction and canon. Neither the exact model ID nor inference settings were supplied. No controlled comparison or persistent memory test; prior Perchance tests used different prompts and histories. Proposed next test: use identical complete Character Core and a fixed synthetic transcript across providers, evaluate canon grounding, concise replies, teasing versus genuine criticism, correction-aware structured extraction with evidence IDs, and no fabricated facts. Keep role assignment open until results and free-tier eligibility are verified. No private dialogue, user facts or secrets committed; no runtime changes or API activation.

- **2026-12-06 — 3ND-RY Lab 0.1.0 / FRANKENDYSTEIN:** author selected deterministic Android Technical Assistance Unit as parallel development track, with no paid service or personal machine required. Read Master Architecture 1.0 and verified `index.html` sources for Idea, Character 0.3.2, Style DEV 0.2.0 and Vision 0.2; Outfit source unavailable and Image Studio current source not acquired. Character UI includes Pose and Outfit + accessories, overlapping planned Idea/Outfit boundaries; document rather than change them. Added `android/knowledge.json` (16 technical cards, six tools, provenance and explicit planning status), `js/android-engine.mjs`, `js/android-lab.mjs`, `android-lab.html`, `tests/android-engine.test.mjs`. Deterministic matching and ambiguity selection, technical-only fallback, link directory, diagnostics; no AI, external inference, personal memory or automatic transfer. 14 synthetic pure-function tests passed in JS runtime; module UI syntax parsed, full Node suite and live browser not run. Public tool URLs unverified in browser; provisional icon and Italian UI. Original Companion pages and other repositories unchanged. Next: author opens lab, tests navigation and ambiguous boundaries, supplies missing current generator/Outfit sources; then decide read-only context/Studio Bridge contract. Do not equate source controls with verified deployed functionality. No private dialogue or secrets committed.

- **2026-12-06 — 3ND-RY Lab 0.2.0 / Behavioral Firmware 0.1.0:** author confirmed skeleton works and requested limited attitudes plus dry sarcasm inspired by Endy. Added deterministic `js/android-behavior.mjs` with eight operational states, explicit informal phrase patterns, rotating canned lines, same-session repetition detection (30 s), standby (45 s), technical precedence and no alteration of returned knowledge cards. Added toggle and state preview, distinct diagnostics and two exact source-derived chibi portraits compressed to 96 × 88 WebP with verified Git blob checksums. Friendly portrait reused for neutral/thinking/satisfied/confused/alarm/standby; sarcastic portrait reused for sarcastic/impatient. Six dedicated illustrations pending; not eight image assets. No artificial emotional reasoning, inference, persistent social memory or external model calls. All 19 behavioral checks and 14 existing technical lookup checks passed in JS runtime; UI module syntax checked, full Node suite and live browser not run. No changes to Knowledge Base, main Companion, Character Bible, generator, or other tools. Next: author tests natural wording, repeat behavior, toggle and state preview; add dedicated expression assets and contextual Studio Bridge after validating tool boundaries. Zero additional paid services.
