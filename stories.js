import { UNTOLD_STORIES } from './stories-data.js';

const STORY_ART = {
  'st-shipbuilding': { src: './assets/sewn-boita.jpg', alt: 'Ancient Odia shipwrights crafting a sewn-plank Boita vessel' },
  'st-africa-trade': { src: './assets/maritime-ports.jpg', alt: 'Busy ancient Kalinga coastal port at dusk' },
  'st-raibania': { src: './assets/real/raibania-real.jpg', alt: 'Real HD photograph of the red-laterite walls and temple of Raibania Fort, Odisha' },
  'st-bhauma-queens': { src: './assets/real/ratnagiri.jpg', alt: 'Real HD photograph of Ratnagiri Buddhist heritage, patronized during the Bhauma-Kara era' },
  'st-kalapahad-1568': { src: './assets/paika-defense.jpg', alt: 'Defenders standing resolute on ancient Odia fortress ramparts' },
  'st-chakhi-khuntia': { src: './assets/real/jagannath-puri.jpg', alt: 'Real HD wide-view photograph of Shree Jagannath Temple, Puri' },
  'st-koya-tama-dora': { src: './assets/paika-akhada.jpg', alt: 'Traditional Odia warriors training inside a torchlit courtyard' },
  'st-iron-metallurgy': { src: './assets/real/konark-sun.jpg', alt: 'Real HD photograph of Konark Sun Temple architecture and iron-beam engineering' },
  'st-talapatra-science': { src: './assets/real/talapatra-real.jpg', alt: 'Real Odia palm-leaf (Talapatra) manuscript at Odisha State Museum, Bhubaneswar' },
  'st-pathani-bamboo': { src: './assets/real/talapatra-real.jpg', alt: 'Real Odia palm-leaf manuscript heritage representing traditional astronomical calculation' },
  'st-raghurajpur': { src: './assets/real/odissi-dance.jpg', alt: 'Real HD photograph of Gotipua classical dance performance in Odisha' },
  'st-balijatra-legend': { src: './assets/hero-kalinga.jpg', alt: 'Ancient Kalinga Boita fleet crossing the golden Bay of Bengal' },
  'st-konark-giraffe': { src: './assets/real/konark-sun.jpg', alt: 'Real HD photograph of Konark Sun Temple, home to the 13th-century African giraffe relief' },
  'st-konark-floating-idol': { src: './assets/real/konark-sun.jpg', alt: 'Real HD photograph of Konark Sun Temple architecture behind the legendary floating Surya idol' },
  'st-vanished-architecture': { src: './assets/real/jagannath-puri.jpg', alt: 'Real HD photograph of Shree Jagannath Temple Rekha Deula architecture' },
  'st-odisha-tantra': { src: './assets/real/hirapur-yogini.jpg', alt: 'Real HD photograph of the Chausath Yogini Temple at Hirapur, Odisha' }
};

const storiesGrid = document.getElementById('stories-grid');
const dialog = document.getElementById('detail-dialog');
const dialogImg = document.getElementById('dialog-hero-img');
const dialogKicker = document.getElementById('dialog-kicker');
const dialogTitle = document.getElementById('detail-dialog-title');
const dialogMeta = document.getElementById('dialog-meta');
const dialogParagraphs = document.getElementById('dialog-paragraphs');
const dialogLegacy = document.getElementById('dialog-legacy');

let activeCat = 'all';

function openStory(story) {
  const art = STORY_ART[story.id] || { src: './assets/hero-kalinga.jpg', alt: story.title };
  if (dialogImg) {
    dialogImg.src = art.src;
    dialogImg.alt = art.alt;
  }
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
    const art = STORY_ART[story.id] || { src: './assets/hero-kalinga.jpg', alt: story.title };
    const card = document.createElement('article');
    card.className = 'war-card';

    const visual = document.createElement('div');
    visual.className = 'story-card-visual';
    const img = document.createElement('img');
    img.src = art.src;
    img.alt = art.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    visual.append(img);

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
    card.append(visual, tag, h3, p, footer);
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
