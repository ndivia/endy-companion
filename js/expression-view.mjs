// DOM adapter: keep the current emoji visible until its sticker loads.
export function renderAvatar(avatar, { src, emoji }) {
  const doc = avatar.ownerDocument;
  const fallback = doc.createElement('span');
  fallback.textContent = emoji;
  if (!src) {
    avatar.replaceChildren(fallback);
    return;
  }
  const image = doc.createElement('img');
  image.alt = '';
  image.hidden = true;
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  image.addEventListener('load', () => {
    if (!avatar.contains(image)) return;
    fallback.hidden = true;
    image.hidden = false;
  });
  image.addEventListener('error', () => {
    if (!avatar.contains(image)) return;
    image.remove();
    fallback.hidden = false;
  });
  avatar.replaceChildren(fallback, image);
  image.src = src;
}
