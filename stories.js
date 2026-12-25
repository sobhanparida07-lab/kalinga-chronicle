import { UNTOLD_STORIES } from './stories-data.js';

const storiesGrid = document.getElementById('stories-grid');
const dialog = document.getElementById('detail-dialog');
const dialogKicker = document.getElementById('dialog-kicker');
const dialogTitle = document.getElementById('detail-dialog-title');
const dialogMeta = document.getElementById('dialog-meta');
const dialogParagraphs = document.getElementById('dialog-paragraphs');
const dialogLegacy = document.getElementById('dialog-legacy');

let activeCat = 'all';

function openStory(story) {
  dialogKicker.textContent = `${story.tag} · ${story.era}`;
  dialogTitle.textContent = story.title;
  dialogMeta.innerHTML = '';
  const m1 = document.createElement('span');
  m1.textContent = `📖 ${story.readTime}`;
  dialogMeta.append(m1);

  dialogParagraphs.innerHTML = '';
  for (const text of story.paragraphs) {
    const p = document.createElement('p');
    p.textContent = text;
    dialogParagraphs.append(p);
  }
  dialogLegacy.textContent = story.fact;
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

function renderStories() {
  if (!storiesGrid) return;
  storiesGrid.innerHTML = '';
  const list =
    activeCat === 'all'
      ? UNTOLD_STORIES
      : UNTOLD_STORIES.filter((s) => s.category === activeCat);

  for (const story of list) {
    const card = document.createElement('article');
    card.className = 'war-card';

    const tag = document.createElement('span');
    tag.className = 'war-tag';
    tag.textContent = story.tag;

    const h3 = document.createElement('h3');
    h3.textContent = story.title;

    const p = document.createElement('p');
    p.textContent = story.summary;

    const footer = document.createElement('div');
    footer.className = 'war-footer';

    const meta = document.createElement('span');
    meta.className = 'war-metric';
    meta.textContent = `${story.era} · ${story.readTime}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'read-more-btn';
    btn.textContent = 'Read Story →';
    btn.addEventListener('click', () => openStory(story));

    footer.append(meta, btn);
    card.append(tag, h3, p, footer);
    storiesGrid.append(card);
  }
}

document.querySelectorAll('[data-story-cat]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCat = btn.dataset.storyCat;
    document.querySelectorAll('[data-story-cat]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderStories();
  });
});

renderStories();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
