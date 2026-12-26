/* Offline-First Narrated Audio Engine (Web Speech Synthesis) — Kalinga Chronicle v4.6 */

import { getCurrentLang } from './i18n.js';

let isSpeaking = false;
let activeBtn = null;

function setBtnState(btn, label, pressed) {
  if (!btn) return;
  btn.textContent = label;
  btn.setAttribute('aria-pressed', String(pressed));
}

export function stopNarration() {
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
  isSpeaking = false;
  activeBtn = null;
  document.querySelectorAll('.listen-btn').forEach((btn) => {
    setBtnState(btn, '🔊 Listen', false);
  });
}

function pickBestVoice(preferredLang) {
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === preferredLang.toLowerCase());
  if (exact) return exact;

  const base = preferredLang.split('-')[0].toLowerCase();
  const sameBase = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(base));
  if (sameBase) return sameBase;

  // Safe fallback for devices without Odia/Hindi voices installed
  return (
    voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) ||
    voices.find((v) => v.default) ||
    voices[0]
  );
}

export function toggleNarration(text, triggerBtn) {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    alert('Audio narration is not supported in this browser.');
    return;
  }

  // Clicking the active button stops playback
  if (isSpeaking && triggerBtn === activeBtn) {
    stopNarration();
    return;
  }

  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return;

  const lang = getCurrentLang();
  const targetLang = lang === 'or' ? 'or-IN' : lang === 'hi' ? 'hi-IN' : lang === 'sa' ? 'sa-IN' : 'en-IN';
  const voice = pickBestVoice(targetLang);

  // Stop any previous speech before queuing the new one
  const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  if (wasBusy) {
    stopNarration();
  }

  const utter = new SpeechSynthesisUtterance(clean);
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = 'en-IN';
  }
  utter.rate = 0.96;
  utter.pitch = 1.0;
  utter.volume = 1.0;

  isSpeaking = true;
  activeBtn = triggerBtn || null;
  setBtnState(triggerBtn, '⏹ Stop', true);

  utter.onstart = () => {
    isSpeaking = true;
    setBtnState(triggerBtn, '⏹ Stop', true);
  };

  utter.onend = () => stopNarration();
  utter.onerror = (ev) => {
    // Ignore 'canceled' / 'interrupted' fired intentionally by stopNarration()
    if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return;
    stopNarration();
  };

  const startSpeak = () => {
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utter);
    } catch (_) {
      stopNarration();
    }
  };

  // Chromium & Safari bug workaround: delay speak slightly after cancel()
  if (wasBusy) {
    setTimeout(startSpeak, 80);
  } else {
    startSpeak();
  }
}

/* Auto-attach a Listen button inside any story/war/landmark detail modal */
function mountModalListenButton() {
  const header = document.querySelector('#detail-dialog .dialog-header');
  if (!header || header.querySelector('.listen-btn')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'listen-btn';
  btn.textContent = '🔊 Listen';
  btn.setAttribute('aria-pressed', 'false');
  btn.addEventListener('click', () => {
    const title = document.getElementById('detail-dialog-title')?.textContent || '';
    const body = document.getElementById('dialog-paragraphs')?.textContent || '';
    toggleNarration(`${title}. ${body}`, btn);
  });

  const closeForm = header.querySelector('form');
  if (closeForm) {
    header.insertBefore(btn, closeForm);
  } else {
    header.append(btn);
  }

  document.getElementById('detail-dialog')?.addEventListener('close', stopNarration);
}

/* Auto-attach a Listen button on Hero intro */
function mountHeroListenButton() {
  const actions = document.querySelector('.hero-actions');
  if (!actions || actions.querySelector('.listen-btn')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn-outline listen-btn';
  btn.textContent = '🔊 Listen';
  btn.setAttribute('aria-pressed', 'false');
  btn.addEventListener('click', () => {
    const title = document.querySelector('.hero-title, .page-hero-title')?.textContent || '';
    const sub = document.querySelector('.hero-subtitle')?.textContent || '';
    toggleNarration(`${title}. ${sub}`, btn);
  });
  actions.append(btn);
}

// Pre-warm voices list (Chrome populates asynchronously)
if ('speechSynthesis' in window) {
  try {
    window.speechSynthesis.getVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  } catch (_) {}
}

mountModalListenButton();
mountHeroListenButton();
window.addEventListener('beforeunload', stopNarration);
