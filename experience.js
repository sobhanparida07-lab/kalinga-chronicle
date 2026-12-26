/* Kalinga Chronicle — Universal Reading Companion (v58)
   Adds: golden scroll progress bar, offline Bookmarks tray, and smooth Back-to-Top button. */

const BM_KEY = 'kalinga_bookmarks_v1';

function readBookmarks() {
  try {
    const raw = JSON.parse(localStorage.getItem(BM_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch (_) {
    return [];
  }
}

function writeBookmarks(list) {
  try {
    localStorage.setItem(BM_KEY, JSON.stringify(list));
  } catch (_) {}
}

function getPageMeta() {
  const path = location.pathname.split('/').pop() || 'index.html';
  const title = (document.title || path).replace(/\s+[—–-]\s+Kalinga Chronicle.*$/i, '').trim();
  return { url: `./${path}`, title };
}

function mountReadingBar() {
  if (document.getElementById('kc-read-progress')) return;
  const bar = document.createElement('div');
  bar.id = 'kc-read-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    bar.style.width = `${pct.toFixed(1)}%`;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

function mountFloatingActions() {
  if (document.getElementById('kc-float-dock')) return;

  const dock = document.createElement('div');
  dock.id = 'kc-float-dock';
  dock.setAttribute('aria-label', 'Page tools');

  const meta = getPageMeta();
  const isSaved = () => readBookmarks().some((b) => b.url === meta.url);

  const bmBtn = document.createElement('button');
  bmBtn.type = 'button';
  bmBtn.className = 'kc-dock-btn';
  const syncBm = () => {
    const saved = isSaved();
    bmBtn.textContent = saved ? '★ Saved' : '☆ Save';
    bmBtn.setAttribute('aria-pressed', String(saved));
    bmBtn.title = saved ? 'Remove from saved chapters' : 'Save this chapter for later';
  };
  syncBm();

  bmBtn.addEventListener('click', () => {
    const list = readBookmarks();
    const idx = list.findIndex((b) => b.url === meta.url);
    if (idx >= 0) list.splice(idx, 1);
    else list.unshift({ url: meta.url, title: meta.title });
    writeBookmarks(list.slice(0, 20));
    syncBm();
    renderTray();
  });

  const trayBtn = document.createElement('button');
  trayBtn.type = 'button';
  trayBtn.className = 'kc-dock-btn';
  trayBtn.textContent = '📚';
  trayBtn.setAttribute('aria-label', 'Open saved chapters');
  trayBtn.title = 'Saved chapters';

  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'kc-dock-btn kc-top-btn';
  topBtn.textContent = '↑';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.hidden = true;
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  window.addEventListener('scroll', () => {
    topBtn.hidden = window.scrollY < 420;
  }, { passive: true });

  const tray = document.createElement('div');
  tray.id = 'kc-bookmark-tray';
  tray.hidden = true;

  function renderTray() {
    const list = readBookmarks();
    tray.innerHTML = '';
    const hdr = document.createElement('div');
    hdr.className = 'kc-tray-head';
    hdr.innerHTML = '<strong>Saved Chapters</strong>';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Close saved chapters');
    close.addEventListener('click', () => { tray.hidden = true; });
    hdr.append(close);
    tray.append(hdr);

    if (!list.length) {
      const empty = document.createElement('p');
      empty.className = 'kc-tray-empty';
      empty.textContent = 'Tap ☆ Save on any page to bookmark it offline here.';
      tray.append(empty);
      return;
    }

    for (const item of list) {
      const a = document.createElement('a');
      a.className = 'kc-tray-link';
      a.href = item.url;
      a.textContent = item.title;
      tray.append(a);
    }
  }

  trayBtn.addEventListener('click', () => {
    renderTray();
    tray.hidden = !tray.hidden;
  });

  dock.append(bmBtn, trayBtn, topBtn);
  document.body.append(tray, dock);
}

if (!location.pathname.includes('/showcase.html')) {
  mountReadingBar();
  mountFloatingActions();
}
