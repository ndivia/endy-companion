# ENDY Companion — integration proposal 0.1 (2026-12-08)

Status: preliminary, author-approved direction; the concrete message contract is an isolated lab proposal, not the final shared Card Bridge. Based on Master Architecture 1.1, sections 2, 4.1, 5.1–5.2, 7–8.

## Master Architecture amendment for coordination

Companion is an optional cross-cutting assistance layer, not a sixth creative application. ENDY (future personality mode, FRANKENDYSTEIN) and 3ND-RY (deterministic technical fallback) share the presentation and technical documentation. Image owns the creative session. Companion does not own, import, export, rewrite, interpret on behalf of, or add sections to Card data. Vision remains text-only and retains its own existing bridge. The creative apps work without Companion.

Reserve an optional logical Companion Channel beside the Card Channel. Initially read-only, host-owned and minimum context only; later action requests, if approved, require a separate validated, allowlisted host command contract, explicit user authorization for modifications and native editor ownership. Do not define write commands now. No prompt, image, Card, personal memory, user identity or secret is transmitted through this preliminary channel. No model calls or paid services.

A common dock is mounted in reserved layout space, never over controls. Initial state minimized; expand on user action; hide and recall; no automatic opening. Desktop side docking and mobile keyboard validation later. Keep the iframe mounted when hidden/minimized, but do not claim cross-app chat continuity: it is a separate later session/storage task and may be affected by origin/partitioning.

## Prototype channel (not Card schema)

Identifier `endy-companion/0.1`. Every message includes channel, per-mount session nonce, type, integer seq. Exact HTTPS origins and Window source in production; local HTTP supported for the lab. Host and child use explicit target origin; no wildcard. Host supplies context; child sends hello and acknowledgement. Child ignores stale context sequences. A load-time probe handles handshake timing. No host commands, no cross-editor messaging.

- Child → host: hello (seq 0); ack (matching received seq).
- Host → child: probe (seq 0); context (increasing seq).
- Context fields: studio enum image/character/idea/style/vision; version label; mode unknown/free/card; status ready/busy/error/unknown; subjectCount and characterCount nullable nonnegative integers (Image/Card only); warnings allowlisted codes. Unknown fields rejected. No creative content.

The embedding origin is passed in the iframe URL fragment for the lab; this binds messaging to the actual parent window and exact origin, not to an approved production host list. Production needs explicit trusted origin configuration, Perchance sandbox/iframe feasibility and isolation review before exposure to any private data. No production guarantee. Failure should leave host usable; iframe loading/handshake diagnostics are lab-only.

## Rollout

1. Align KB with revision 1.1; preserve technical lab.
2. Test minimal reusable dock with simulated host and read-only handshake. Host workspace is normal flex flow with scroll; hidden/minimized frame retained.
3. After Character consolidates and native Card import/export tests, integrate one optional host adapter in a test clone; validate no occlusion, keyboard, reconnect, failure and actual context.
4. Extend progressively to other editors, then Image 2.0; Vision context-only, no Card.
5. Connect ENDY personality when ready; conversational continuity and explicit consent for any AI context transfer separately.

No edits to other repositories or the Master Architecture file itself. Submit this amendment to the Master Architecture conversation before freezing the common Bridge contract.
