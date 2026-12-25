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

function renderQuestion() {
  if (!container) return;
  if (idx >= QUIZ_QUESTIONS.length) {
    const prev = Number(localStorage.getItem(BEST_KEY) || 0);
    if (score > prev) localStorage.setItem(BEST_KEY, String(score));
    updateBestDisplay();

    container.innerHTML = `
      <div class="quiz-card quiz-summary">
        <div class="eyebrow">Quiz Complete</div>
        <h2>${getBadge(score)}</h2>
        <p class="quiz-final-score">${score} / ${QUIZ_QUESTIONS.length} Correct</p>
        <p class="section-lead" style="margin-inline:auto;">Share your score with friends and keep exploring Kalinga Chronicle to master every chapter.</p>
        <div style="margin-top:1.5rem;display:flex;gap:0.8rem;justify-content:center;flex-wrap:wrap;">
          <button type="button" id="quiz-restart" class="btn btn-primary">Play Again</button>
          <a href="./index.html" class="btn btn-outline">Back to Home</a>
        </div>
      </div>
    `;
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
