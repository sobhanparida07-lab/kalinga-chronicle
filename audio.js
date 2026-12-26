/* Offline-First Narrated Audio Engine (EN / ଓଡ଼ିଆ / हिन्दी / संस्कृतम्) — Kalinga Chronicle v62
   Zero external audio downloads — keeps the site fast and agile. */

import { getCurrentLang } from './i18n.js';

let isSpeaking = false;
let activeBtn = null;

function listenLabel() {
  const lang = getCurrentLang();
  if (lang === 'or') return '🔊 ଶୁଣନ୍ତୁ';
  if (lang === 'hi') return '🔊 सुनें';
  if (lang === 'sa') return '🔊 शृणोतु';
  return '🔊 Listen';
}

function stopLabel() {
  const lang = getCurrentLang();
  if (lang === 'or') return '⏹ ବନ୍ଦ';
  if (lang === 'hi') return '⏹ रोकें';
  if (lang === 'sa') return '⏹ विरमतु';
  return '⏹ Stop';
}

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
  const lbl = listenLabel();
  document.querySelectorAll('.listen-btn').forEach((btn) => {
    setBtnState(btn, lbl, false);
  });
}

function detectScriptLang(text, fallbackLang) {
  if (/[\u0B00-\u0B7F]/.test(text)) return 'or-IN';
  if (/[\u0900-\u097F]/.test(text)) return fallbackLang === 'sa' ? 'sa-IN' : 'hi-IN';
  if (fallbackLang === 'or') return 'or-IN';
  if (fallbackLang === 'hi') return 'hi-IN';
  if (fallbackLang === 'sa') return 'sa-IN';
  return 'en-IN';
}

function pickBestVoice(preferredLang) {
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const chain =
    preferredLang === 'sa-IN'
      ? ['sa-in', 'hi-in', 'en-in', 'en']
      : preferredLang === 'or-IN'
        ? ['or-in', 'bn-in', 'hi-in', 'en-in', 'en']
        : preferredLang === 'hi-IN'
          ? ['hi-in', 'en-in', 'en']
          : ['en-in', 'en-gb', 'en-us', 'en'];

  for (const code of chain) {
    const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === code);
    if (exact) return exact;
    const prefix = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(code.split('-')[0]));
    if (prefix) return prefix;
  }

  return voices.find((v) => v.default) || voices[0];
}

export function toggleNarration(text, triggerBtn) {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    alert('Audio narration is not supported in this browser.');
    return;
  }

  if (isSpeaking && triggerBtn === activeBtn) {
    stopNarration();
    return;
  }

  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return;

  const lang = getCurrentLang();
  const targetLang = detectScriptLang(clean, lang);
  const voice = pickBestVoice(targetLang);

  // Honest fallback: if device lacks an Odia/Sanskrit voice, speak the English original clearly instead of silent failure
  const hasNativeVoice =
    voice &&
    ((targetLang === 'or-IN' && voice.lang.toLowerCase().startsWith('or')) ||
      (targetLang === 'sa-IN' && (voice.lang.toLowerCase().startsWith('sa') || voice.lang.toLowerCase().startsWith('hi'))) ||
      (targetLang === 'hi-IN' && voice.lang.toLowerCase().startsWith('hi')) ||
      targetLang === 'en-IN');

  let spokenText = clean;
  if (!hasNativeVoice && (targetLang === 'or-IN' || targetLang === 'sa-IN' || targetLang === 'hi-IN')) {
    const enTitle = document.querySelector('.hero-title, .page-hero-title')?.dataset?.enHtml?.replace(/<[^>]+>/g, '') || '';
    const enSub = document.querySelector('.hero-subtitle')?.dataset?.enText || '';
    if (enTitle || enSub) spokenText = `${enTitle}. ${enSub}`;
  }

  const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  if (wasBusy) stopNarration();

  const utter = new SpeechSynthesisUtterance(spokenText);
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = 'en-IN';
  }
  utter.rate = targetLang === 'sa-IN' ? 0.88 : 0.96;
  utter.pitch = 1.0;
  utter.volume = 1.0;

  isSpeaking = true;
  activeBtn = triggerBtn || null;
  setBtnState(triggerBtn, stopLabel(), true);

  utter.onstart = () => {
    isSpeaking = true;
    setBtnState(triggerBtn, stopLabel(), true);
  };
  utter.onend = () => stopNarration();
  utter.onerror = (ev) => {
    if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return;
    stopNarration();
  };

  const startSpeak = () => {
    try {
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      window.speechSynthesis.speak(utter);
    } catch (_) {
      stopNarration();
    }
  };

  if (wasBusy) setTimeout(startSpeak, 80);
  else startSpeak();
}

function mountModalListenButton() {
  const header = document.querySelector('#detail-dialog .dialog-header');
  if (!header || header.querySelector('.listen-btn')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'listen-btn';
  btn.textContent = listenLabel();
  btn.setAttribute('aria-pressed', 'false');
  btn.addEventListener('click', () => {
    const title = document.getElementById('detail-dialog-title')?.textContent || '';
    const body = document.getElementById('dialog-paragraphs')?.textContent || '';
    toggleNarration(`${title}. ${body}`, btn);
  });

  const closeForm = header.querySelector('form');
  if (closeForm) header.insertBefore(btn, closeForm);
  else header.append(btn);

  document.getElementById('detail-dialog')?.addEventListener('close', stopNarration);
}

function mountHeroListenButton() {
  const actions = document.querySelector('.hero-actions');
  if (!actions || actions.querySelector('.listen-btn')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn-outline listen-btn';
  btn.textContent = listenLabel();
  btn.setAttribute('aria-pressed', 'false');
  btn.addEventListener('click', () => {
    const title = document.querySelector('.hero-title, .page-hero-title')?.textContent || '';
    const sub = document.querySelector('.hero-subtitle')?.textContent || '';
    toggleNarration(`${title}. ${sub}`, btn);
  });
  actions.append(btn);
}

window.addEventListener('kalinga-lang-change', () => {
  stopNarration();
});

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
