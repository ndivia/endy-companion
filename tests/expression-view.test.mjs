import assert from 'node:assert/strict';
import { renderAvatar } from '../js/expression-view.mjs';

// A minimal DOM double to exercise renderer behavior without a browser.
class Element {
  constructor(tag, ownerDocument) {
    this.tag = tag;
    this.ownerDocument = ownerDocument;
    this.children = [];
    this.handlers = {};
    this.hidden = false;
  }
  replaceChildren(...children) {
    for (const child of this.children) child.parent = null;
    this.children = children;
    for (const child of children) child.parent = this;
  }
  contains(child) { return this.children.includes(child); }
  addEventListener(type, handler) { this.handlers[type] = handler; }
  emit(type) { this.handlers[type]?.(); }
  remove() {
    if (this.parent) this.parent.replaceChildren(...this.parent.children.filter(c => c !== this));
  }
}
const doc = { createElement: tag => new Element(tag, doc) };
const avatar = doc.createElement('span');
renderAvatar(avatar, { src: null, emoji: '😏' });
assert.equal(avatar.children.length, 1);
assert.equal(avatar.children[0].textContent, '😏');
renderAvatar(avatar, { src: 'smirk.png', emoji: '😏' });
let [fallback, image] = avatar.children;
assert.equal(fallback.hidden, false);
assert.equal(image.hidden, true);
image.emit('load');
assert.equal(fallback.hidden, true);
assert.equal(image.hidden, false);
image.emit('error');
assert.equal(avatar.children.length, 1);
assert.equal(fallback.hidden, false);
renderAvatar(avatar, { src: 'thinking.png', emoji: '🤔' });
const stale = avatar.children[1];
renderAvatar(avatar, { src: 'enjoy.png', emoji: '😊' });
[fallback, image] = avatar.children;
stale.emit('load');
stale.emit('error');
assert.equal(fallback.hidden, false);
assert.equal(image.hidden, true);
assert.equal(image.src, 'enjoy.png');
image.emit('load');
assert.equal(fallback.hidden, true);
assert.equal(image.hidden, false);
console.log('PASS: emoji fallback, image load/error, and stale events.');
