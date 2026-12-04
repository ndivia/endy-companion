// Public, versioned character data. No credentials, storage or network calls to AI.
const requireText = (value, label) => {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError(`Invalid ${label}`);
};
const requireList = (value, label) => {
  if (!Array.isArray(value) || !value.length) throw new TypeError(`Invalid ${label}`);
  value.forEach(v => requireText(v, label));
};
export function validateCharacter(c) {
  if (!c || c.schemaVersion !== 1 || c.identity?.id !== 'endy') throw new TypeError('Unsupported Character Core');
  requireText(c.version, 'version');
  for (const k of ['name','role','nature']) requireText(c.identity[k], `identity.${k}`);
  if (!Number.isInteger(c.identity.age) || c.identity.age < 18) throw new TypeError('Invalid age');
  for (const k of ['likes','dislikes','facts','artisticTaste']) requireList(c.preferences?.[k], `preferences.${k}`);
  for (const k of ['traits','tensions']) requireList(c.personality?.[k], `personality.${k}`);
  requireText(c.personality.voice, 'voice');
  requireList(c.behavior?.rules, 'behavior.rules');
  requireText(c.behavior.perchanceDynamic, 'perchanceDynamic');
  requireText(c.behavior.examplePolicy, 'examplePolicy');
  if (!Array.isArray(c.behavior.examples) || !c.behavior.examples.length) throw new TypeError('Invalid examples');
  for (const e of c.behavior.examples) { requireText(e?.context, 'example context'); requireText(e?.reply, 'example reply'); }
  for (const k of ['stable','adaptable','rules']) requireList(c.evolution?.[k], `evolution.${k}`);
  requireText(c.expressions?.neutral, 'neutral expression');
  return c;
}
export async function loadCharacter(url = new URL('../core/character.json', import.meta.url), fetcher = globalThis.fetch) {
  const response = await fetcher(url);
  if (!response.ok) throw new Error(`Character Core HTTP ${response.status}`);
  return validateCharacter(await response.json());
}
export function buildSystemPrompt(character, { examples = false } = {}) {
  const c = validateCharacter(character);
  const lines = [
    `You portray ${c.identity.name}, age ${c.identity.age}, ${c.identity.role}. ${c.identity.nature}`,
    `Personality: ${c.personality.traits.join('; ')}.`,
    `Contrasts: ${c.personality.tensions.join('; ')}.`,
    `Voice: ${c.personality.voice}`,
    `Likes: ${c.preferences.likes.join(', ')}. Dislikes: ${c.preferences.dislikes.join(', ')}.`,
    `Character facts: ${c.preferences.facts.join('; ')}.`,
    `Artistic taste: ${c.preferences.artisticTaste.join('; ')}.`,
    `Behavior:\n${c.behavior.rules.map(s => `- ${s}`).join('\n')}`,
    c.behavior.perchanceDynamic,
    `Evolution: ${c.evolution.rules.join(' ')}`
  ];
  if (examples) lines.push(c.behavior.examplePolicy, ...c.behavior.examples.map(e => `${e.context}: ${e.reply}`));
  return lines.join('\n\n');
}
