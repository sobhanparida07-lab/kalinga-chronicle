import { LANDMARKS } from './landmarks-data.js';

const grid = document.getElementById('landmarks-grid');
const dialog = document.getElementById('detail-dialog');
const dialogImg = document.getElementById('dialog-hero-img');
const dialogKicker = document.getElementById('dialog-kicker');
const dialogTitle = document.getElementById('detail-dialog-title');
const dialogMeta = document.getElementById('dialog-meta');
const dialogParagraphs = document.getElementById('dialog-paragraphs');
const dialogLegacy = document.getElementById('dialog-legacy');

let activeCat = 'all';

function openLandmark(lm) {
  if (dialogImg) {
    dialogImg.src = lm.image;
    dialogImg.alt = lm.imageAlt;
  }
  dialogKicker.textContent = lm.tag;
  dialogTitle.textContent = lm.title;
  dialogMeta.innerHTML = '';
  const m1 = document.createElement('span');
  m1.textContent = `📍 ${lm.location}`;
  dialogMeta.append(m1);

  dialogParagraphs.innerHTML = '';
  for (const text of lm.paragraphs) {
    const p = document.createElement('p');
    p.textContent = text;
    dialogParagraphs.append(p);
  }
  dialogLegacy.textContent = lm.highlight;
  dialog.showModal();
}

if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
  dialog.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e)) dialog.close(); });
}
dialog?.addEventListener('close', () => { dialog.returnValue = ''; });

function render() {
  if (!grid) return;
  grid.innerHTML = '';
  const list =
    activeCat === 'all'
      ? LANDMARKS
      : LANDMARKS.filter((l) => l.category === activeCat);

  for (const lm of list) {
    const card = document.createElement('article');
    card.className = 'war-card';

    const visual = document.createElement('div');
    visual.className = 'story-card-visual';
    const img = document.createElement('img');
    img.src = lm.image;
    img.alt = lm.imageAlt;
    img.loading = 'lazy';
    img.decoding = 'async';
    visual.append(img);

    const tag = document.createElement('span');
    tag.className = 'war-tag';
    tag.textContent = lm.tag;

    const h3 = document.createElement('h3');
    h3.textContent = lm.title;

    const p = document.createElement('p');
    p.textContent = lm.summary;

    const footer = document.createElement('div');
    footer.className = 'war-footer';

    const meta = document.createElement('span');
    meta.className = 'war-metric';
    meta.textContent = lm.location;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'read-more-btn';
    btn.textContent = 'Explore →';
    btn.addEventListener('click', () => openLandmark(lm));

    footer.append(meta, btn);
    card.append(visual, tag, h3, p, footer);
    grid.append(card);
  }
}

document.querySelectorAll('[data-lm-cat]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCat = btn.dataset.lmCat;
    document.querySelectorAll('[data-lm-cat]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    render();
  });
});

render();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
