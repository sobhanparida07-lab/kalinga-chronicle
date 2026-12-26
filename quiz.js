import { QUIZ_QUESTIONS } from './quiz-data.js';

const container = document.getElementById('quiz-stage');
const bestScoreEl = document.getElementById('quiz-best-score');
const BEST_KEY = 'kalinga_quiz_best';

let idx = 0;
let score = 0;
let answered = false;

function updateBestDisplay() {
  const best = Number(localStorage.getItem(BEST_KEY) || 0);
  if (bestScoreEl) {
    bestScoreEl.textContent = `Best Score: ${best} / ${QUIZ_QUESTIONS.length}`;
  }
}

function getBadge(pts) {
  if (pts === QUIZ_QUESTIONS.length) return '🏆 Kalinga Grand Master';
  if (pts >= 8) return '🥇 Royal Archivist';
  if (pts >= 6) return '🥈 Odisha Historian';
  return '🥉 Curious Seeker';
}

function downloadCertificate(rawName, pts, badge) {
  const name = (rawName || 'Odisha Explorer').trim().slice(0, 48);
  const c = document.createElement('canvas');
  c.width = 1400;
  c.height = 990;
  const ctx = c.getContext('2d');

  // Rich sandstone-ivory certificate backdrop
  const bg = ctx.createLinearGradient(0, 0, 1400, 990);
  bg.addColorStop(0, '#14100c');
  bg.addColorStop(0.5, '#1d1610');
  bg.addColorStop(1, '#100c09');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1400, 990);

  // Double gold frame
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 10;
  ctx.strokeRect(36, 36, 1328, 918);
  ctx.strokeStyle = 'rgba(240,199,107,0.55)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(56, 56, 1288, 878);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f0c76b';
  ctx.font = '700 26px Georgia, serif';
  ctx.fillText('KALINGA CHRONICLE  ·  HERITAGE ARCHIVE OF ODISHA', 700, 165);

  ctx.fillStyle = '#f5efe4';
  ctx.font = '700 64px Georgia, serif';
  ctx.fillText('Certificate of Merit', 700, 275);

  ctx.fillStyle = '#c2b7a6';
  ctx.font = 'italic 30px Georgia, serif';
  ctx.fillText('This proudly recognizes', 700, 365);

  ctx.fillStyle = '#f0c76b';
  ctx.font = '700 58px Georgia, serif';
  ctx.fillText(name, 700, 465);

  ctx.strokeStyle = 'rgba(217,164,65,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(360, 495);
  ctx.lineTo(1040, 495);
  ctx.stroke();

  ctx.fillStyle = '#e7dcc8';
  ctx.font = '28px Georgia, serif';
  ctx.fillText(`for scoring  ${pts} / ${QUIZ_QUESTIONS.length}  on the Odisha & Kalinga Heritage Quiz`, 700, 565);

  ctx.fillStyle = '#f0c76b';
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText(badge.replace(/^[^\w]+/, '').trim(), 700, 645);

  ctx.fillStyle = '#c2b7a6';
  ctx.font = '22px Georgia, serif';
  ctx.fillText(`Awarded on ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}  ·  Jay Jagannath`, 700, 825);
  ctx.fillStyle = '#948978';
  ctx.font = '18px Georgia, serif';
  ctx.fillText('https://sobhanparida07-lab.github.io/kalinga-chronicle/', 700, 868);

  const link = document.createElement('a');
  link.download = `Kalinga_Scholar_Certificate_${name.replace(/[^a-z0-9]+/gi, '_')}.png`;
  link.href = c.toDataURL('image/png');
  link.click();
}

function renderQuestion() {
  if (!container) return;
  if (idx >= QUIZ_QUESTIONS.length) {
    const prev = Number(localStorage.getItem(BEST_KEY) || 0);
    if (score > prev) localStorage.setItem(BEST_KEY, String(score));
    updateBestDisplay();
    const badge = getBadge(score);

    container.innerHTML = `
      <div class="quiz-card quiz-summary">
        <div class="eyebrow">Quiz Complete</div>
        <h2>${badge}</h2>
        <p class="quiz-final-score">${score} / ${QUIZ_QUESTIONS.length} Correct</p>
        <p class="section-lead" style="margin-inline:auto;">Enter your name below to download your free gold-bordered <strong>Kalinga Scholar Certificate</strong>.</p>
        <div style="margin-top:1.2rem;display:flex;gap:0.65rem;justify-content:center;flex-wrap:wrap;align-items:center;">
          <input id="cert-name" type="text" maxlength="48" placeholder="Your name (e.g. Mishu / Sobhan)" aria-label="Name for certificate" style="padding:0.6rem 1rem;border-radius:999px;border:1px solid rgba(217,164,65,0.45);background:#120f0c;color:#f5efe4;font-size:0.98rem;min-width:240px;" />
          <button type="button" id="cert-download" class="btn btn-primary">🏅 Download Certificate</button>
        </div>
        <div style="margin-top:1.5rem;display:flex;gap:0.8rem;justify-content:center;flex-wrap:wrap;">
          <button type="button" id="quiz-restart" class="btn btn-outline">Play Again</button>
          <a href="./index.html" class="btn btn-outline">Back to Home</a>
        </div>
      </div>
    `;
    container.querySelector('#cert-download').addEventListener('click', () => {
      downloadCertificate(container.querySelector('#cert-name').value, score, badge);
    });
    container.querySelector('#quiz-restart').addEventListener('click', () => {
      idx = 0;
      score = 0;
      answered = false;
      renderQuestion();
    });
    return;
  }

  const item = QUIZ_QUESTIONS[idx];
  answered = false;

  container.innerHTML = `
    <div class="quiz-card">
      <div class="quiz-progress">Question ${idx + 1} of ${QUIZ_QUESTIONS.length} · Score: ${score}</div>
      <h2 class="quiz-question"></h2>
      <div class="quiz-options"></div>
      <div id="quiz-feedback" class="quiz-feedback" hidden></div>
      <button type="button" id="quiz-next" class="btn btn-primary" hidden style="margin-top:1rem;">Next Question →</button>
    </div>
  `;

  container.querySelector('.quiz-question').textContent = item.q;
  const optsWrap = container.querySelector('.quiz-options');
  const feedback = container.querySelector('#quiz-feedback');
  const nextBtn = container.querySelector('#quiz-next');

  item.options.forEach((optText, optIdx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-option-btn';
    btn.textContent = optText;
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const correct = optIdx === item.answer;
      if (correct) score++;
      btn.classList.add(correct ? 'is-correct' : 'is-wrong');
      if (!correct) {
        optsWrap.children[item.answer].classList.add('is-correct');
      }
      feedback.hidden = false;
      feedback.innerHTML = `<strong>${correct ? 'Correct! ' : 'Not quite — '}</strong>`;
      const span = document.createElement('span');
      span.textContent = item.explain;
      feedback.append(span);
      nextBtn.hidden = false;
      nextBtn.textContent = idx === QUIZ_QUESTIONS.length - 1 ? 'See My Badge →' : 'Next Question →';
    });
    optsWrap.append(btn);
  });

  nextBtn.addEventListener('click', () => {
    idx++;
    renderQuestion();
  });
}

updateBestDisplay();
renderQuestion();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
