/* Offline-First Narrated Audio Engine (Web Speech Synthesis) — Kalinga Chronicle v4.0 */

import { getCurrentLang } from './i18n.js';

let isSpeaking = false;

export function stopNarration() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  isSpeaking = false;
  document.querySelectorAll('.listen-btn').forEach((btn) => {
    btn.textContent = '🔊 Listen';
    btn.setAttribute('aria-pressed', 'false');
  });
}

export function toggleNarration(text, triggerBtn) {
  if (!('speechSynthesis' in window)) {
    alert('Audio narration is not supported in this browser.');
    return;
  }

  if (isSpeaking) {
    stopNarration();
    return;
  }

  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return;

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(clean);
  const lang = getCurrentLang();
  utter.lang = lang === 'or' ? 'or-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  utter.rate = 0.96;

  utter.onstart = () => {
    isSpeaking = true;
    if (triggerBtn) {
      triggerBtn.textContent = '⏹ Stop';
      triggerBtn.setAttribute('aria-pressed', 'true');
    }
  };

  utter.onend = () => stopNarration();
  utter.onerror = () => stopNarration();

  window.speechSynthesis.speak(utter);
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

mountModalListenButton();
mountHeroListenButton();
window.addEventListener('beforeunload', stopNarration);
