# ENDY Companion — Character Core 0.2.0 (development draft)

Independent module for the future Conversation Engine. Not a complete UI release. First validate and publish UI 0.1.1 separately.

Copy `core/`, `js/` and optionally `tests/` to the root of `endy-companion`. Do not replace the existing index.html with this package. The core file contains public fictional character data only. Private memories must be stored separately. No API credentials, model calls, or personal data belong here.

- `core/character.json`: identity, preferences, personality, behavior, evolution boundary, example tone and expression identifiers.
- `js/character-core.mjs`: schema checks, HTTP loader and system prompt builder. Invalid data fails explicitly; a future UI should catch the failure without affecting the generator.
- `tests/character-core.test.mjs`: run `node tests/character-core.test.mjs` (Node.js 22 tested).

Future browser module usage:

```js
import {loadCharacter, buildSystemPrompt} from './js/character-core.mjs';
const character = await loadCharacter();
const systemPrompt = buildSystemPrompt(character);
```

Serve via HTTP (GitHub Pages or a local server), not file:// for the fetch loader. The current mock chat is unchanged. No AI provider is selected, no memory or vision processing is implemented, and example dialogue is not a response engine. The default prompt excludes visual appearance, examples and expression data to reduce context size. Include examples only if testing indicates they improve tone. Personality traits and artistic tastes are preliminary; validate with the author before fixing the character canon. The architecture document's six core creative applications remain independent; Companion is proposed as an optional transversal appendage, not a seventh mandatory creative application. Report this extension to Master Architecture before integration.
