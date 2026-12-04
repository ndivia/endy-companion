import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateExpressions, loadExpressions, resolveExpression } from '../js/expression-engine.mjs';

const data = JSON.parse(await readFile(new URL('../core/expressions.json', import.meta.url), 'utf8'));
const character = JSON.parse(await readFile(new URL('../core/character.json', import.meta.url), 'utf8'));
assert.equal(validateExpressions(data), data);
assert.equal(Object.keys(data.expressions).length, 18);
for (const [id, entry] of Object.entries(data.expressions)) {
  const resolved = resolveExpression(data, id);
  assert.equal(resolved.id, id);
  assert.equal(resolved.emoji, entry.emoji);
  assert.equal(resolved.src, data.assetBase + entry.file);
  assert.equal(resolveExpression(data, entry.emoji).id, id);
}
for (const id of Object.keys(character.expressions)) {
  assert.ok(Object.hasOwn(data.expressions, id) || Object.hasOwn(data.aliases, id), 'Missing Character Core mapping: ' + id);
}
for (const [id, emoji] of Object.entries(character.expressions)) {
  assert.equal(resolveExpression(data, emoji).id, resolveExpression(data, id).id);
}
assert.equal(resolveExpression(data, '  THINKING ').id, 'thinking');
assert.equal(resolveExpression(data, 'rolling-eyes').id, 'lookup');
assert.equal(resolveExpression(data, 'very-embarrassed').src.split('/').pop(), 'very_embarassed.png');
for (const input of ['unknown', '__proto__', 'constructor', null, undefined, {}])
  assert.equal(resolveExpression(data, input).id, 'emotionless');
assert.deepEqual(resolveExpression(null, 'smirk'), { id: 'emotionless', src: null, emoji: '😑' });
assert.throws(() => validateExpressions({ ...data, schemaVersion: 9 }));
assert.throws(() => validateExpressions({ ...data, defaultExpression: 'missing' }));
assert.throws(() => validateExpressions({ ...data, assetBase: 'https://example.com/' }));
assert.throws(() => validateExpressions({ ...data, aliases: { bad: 'missing' } }));
assert.throws(() => validateExpressions({ ...data, expressions: { ...data.expressions, smirk: { file: '../bad.png', emoji: '😏' } } }));
assert.equal(await loadExpressions('test', async () => ({ ok: true, json: async () => data })), data);
await assert.rejects(loadExpressions('test', async () => ({ ok: false, status: 404 })), /404/);
console.log('PASS: 18 expressions, Character Core aliases, emoji mapping, fallback, validation and loader.');
