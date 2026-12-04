// Standalone expression resolver. No AI, storage or DOM dependencies.
const ASSET_BASE = 'https://raw.githubusercontent.com/ndivia/endy-character-studio/main/stickers/';
const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const idPattern = /^[a-z][a-z0-9-]*$/;

export function validateExpressions(data) {
  if (!record(data) || data.schemaVersion !== 1 ||
      typeof data.version !== 'string' || !data.version.trim() ||
      data.assetBase !== ASSET_BASE || !record(data.expressions) ||
      !record(data.aliases)) throw new TypeError('Invalid expression manifest');
  const files = new Set(), emojis = new Set();
  for (const [id, entry] of Object.entries(data.expressions)) {
    if (!idPattern.test(id) || !record(entry) ||
        typeof entry.file !== 'string' || !/^[a-z0-9_]+\.png$/.test(entry.file) ||
        typeof entry.emoji !== 'string' || !entry.emoji.trim() ||
        files.has(entry.file) || emojis.has(entry.emoji))
      throw new TypeError('Invalid or duplicate expression: ' + id);
    files.add(entry.file);
    emojis.add(entry.emoji);
  }
  if (typeof data.defaultExpression !== 'string' ||
      !own(data.expressions, data.defaultExpression))
    throw new TypeError('Invalid default expression');
  for (const [alias, target] of Object.entries(data.aliases)) {
    if (!alias.trim() || own(data.expressions, alias) || emojis.has(alias) ||
        typeof target !== 'string' || !own(data.expressions, target))
      throw new TypeError('Invalid expression alias: ' + alias);
  }
  return data;
}

export async function loadExpressions(
  url = new URL('../core/expressions.json', import.meta.url),
  fetcher = globalThis.fetch
) {
  const response = await fetcher(url);
  if (!response.ok) throw new Error('Expression manifest HTTP ' + response.status);
  return validateExpressions(await response.json());
}

export function resolveExpression(data, requested) {
  // A missing manifest must not break the UI.
  if (data == null) return { id: 'emotionless', src: null, emoji: '😑' };
  const manifest = validateExpressions(data);
  const key = typeof requested === 'string' ? requested.trim().toLowerCase() : '';
  const entries = manifest.expressions;
  const id = own(entries, key) ? key :
    own(manifest.aliases, key) ? manifest.aliases[key] :
    Object.keys(entries).find(id => entries[id].emoji === key) ??
    manifest.defaultExpression;
  const entry = entries[id];
  return { id, src: new URL(entry.file, manifest.assetBase).href, emoji: entry.emoji };
}
