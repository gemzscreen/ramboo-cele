// Terms: rounds of ten definitions, each with four terms that are easily mixed
// up. After an answer the meaning of all four is shown. No timer and no score
// in the Progress figures; missed terms can be practised again.
import { termRound, termPool, createTermStore, ROUND } from '../engine/terms.js';
import { SUBJECTS } from '../engine/exam.js';
import { randomSeed } from '../engine/rng.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function mountTerms(root, { terms, storage }) {
  const store = createTermStore(storage, terms);
  let subject = 'ALL'; let source = 'all';
  let round = null; let q = 0; let picks = [];

  const on = (role, fn) => { for (const el of root.querySelectorAll(`[data-role="${role}"]`)) el.addEventListener('click', fn); };
  const focusOn = (selector) => { const el = root.querySelector(selector); if (el) el.focus(); };

  function renderSetup() {
    const missed = termPool(terms, subject, store.missed()).length;
    if (!missed) source = 'all';
    const radios = (name, options, current) => options.map(([value, label, hint, disabled]) =>
      `<label${disabled ? ' class="is-disabled"' : ''}><input type="radio" name="${name}" value="${value}"${value === current ? ' checked' : ''}${disabled ? ' disabled' : ''}><span>${label}<small>${hint}</small></span></label>`).join('');
    root.innerHTML = `
      <div class="practice-setup">
        <fieldset class="segmented"><legend>Subject</legend>
          ${radios('terms-subject', ['ALL', ...SUBJECTS].map((s) => [s, s === 'ALL' ? 'All' : s, `${termPool(terms, s).length} terms`]), subject)}
        </fieldset>
        <fieldset class="segmented"><legend>Terms</legend>
          ${radios('terms-source', [['all', 'All', 'new ones first'], ['missed', 'My missed terms', missed ? `${missed} to fix` : 'none to fix', missed === 0]], source)}
        </fieldset>
        <p class="practice-info">Read the definition and choose the term, ${source === 'missed' ? Math.min(ROUND, missed) : ROUND} in a round. There is no timer.</p>
        <div class="live-actions practice-start"><button type="button" class="btn btn-primary" data-role="start">Start round</button></div>
      </div>`;
    for (const input of root.querySelectorAll('input')) {
      input.addEventListener('change', () => {
        if (input.name === 'terms-subject') subject = input.value; else source = input.value;
        renderSetup();
        focusOn(`input[name="${input.name}"]:checked`);
      });
    }
    on('start', start);
  }

  function start() {
    round = termRound({ terms, subject, seed: randomSeed(), missed: source === 'missed' ? store.missed() : null, avoid: store.seen() });
    q = 0; picks = [];
    renderItem();
    focusOn('.choice input');
  }

  function renderItem() {
    const { term, choices, answerIndex } = round[q];
    const pick = picks[q];
    const done = pick !== undefined;
    root.innerHTML = `
      <div class="practice-bar"><span class="practice-progress">Terms · ${term.subject} · ${q + 1} of ${round.length}</span></div>
      <p class="stem">${term.def}</p>
      <fieldset class="practice-item">
        <legend class="item-ask">Which term is this?</legend>
        <div class="choices">${choices.map((c, j) => {
          const right = done && j === answerIndex; const wrong = done && j === pick && !right;
          return `<label class="choice${right ? ' is-correct' : ''}${wrong ? ' is-wrong' : ''}">
            <input type="radio" name="terms-choice" value="${j}"${j === pick ? ' checked' : ''}${done ? ' disabled' : ''}>
            <span class="choice-letter">${LETTERS[j]}</span><span class="choice-text">${c.term}</span>${right ? '<span class="choice-mark">✓ Correct</span>' : wrong ? '<span class="choice-mark">✗ Your answer</span>' : ''}
          </label>`; }).join('')}</div>
      </fieldset>
      <p class="practice-feedback${done ? (pick === answerIndex ? ' is-correct' : ' is-wrong') : ''}" role="status">${done ? (pick === answerIndex ? 'Correct.' : `Not quite. The answer is ${term.term}.`) : ''}</p>
      ${done ? `<div class="solution"><h3>What the others mean</h3><dl class="term-list">${choices.filter((c) => c !== term).map((c) => `<dt>${c.term}</dt><dd>${c.def}</dd>`).join('')}</dl></div>` : ''}
      <div class="live-actions">
        ${done ? `<button type="button" class="btn btn-primary" data-role="next">${q === round.length - 1 ? 'See results' : 'Next term'}</button>` : '<button type="button" class="btn btn-primary" data-role="check" disabled>Check answer</button>'}
        <button type="button" class="btn btn-quiet" data-role="end">End round</button>
      </div>`;
    let selected = null;
    for (const input of root.querySelectorAll('input[name="terms-choice"]')) {
      input.addEventListener('change', () => {
        selected = Number(input.value);
        for (const label of root.querySelectorAll('.choice')) label.classList.toggle('is-selected', label.contains(input));
        root.querySelector('[data-role="check"]').disabled = false;
      });
    }
    on('check', () => {
      if (selected === null) return;
      picks[q] = selected;
      store.record(term.id, selected === answerIndex);
      renderItem();
      focusOn('[data-role="next"]');
    });
    on('next', () => { if (q === round.length - 1) renderResults(); else { q++; renderItem(); focusOn('.choice input'); } });
    on('end', () => { if (picks.length) renderResults(); else { renderSetup(); focusOn('[data-role="start"]'); } });
  }

  function renderResults() {
    const answered = round.slice(0, picks.length);
    const right = answered.filter((item, i) => picks[i] === item.answerIndex).length;
    const missed = answered.filter((item, i) => picks[i] !== item.answerIndex);
    root.innerHTML = `
      <div class="practice-results">
        <dl class="stat-row stat-row-3"><div class="stat"><dt>Score</dt><dd>${right} / ${answered.length}</dd></div></dl>
        ${missed.length ? `<div class="solution"><h3>Terms to review</h3><dl class="term-list">${missed.map(({ term }) => `<dt>${term.term}</dt><dd>${term.def}</dd>`).join('')}</dl></div>` : '<p class="practice-info practice-later">No term missed.</p>'}
        <div class="live-actions"><button type="button" class="btn btn-primary" data-role="again">New round</button></div>
      </div>`;
    on('again', () => { renderSetup(); focusOn('[data-role="start"]'); });
    focusOn('[data-role="again"]');
  }

  renderSetup();
  return {
    store,
    getItem: () => (round ? round[q] : null),
    // The missed terms changed elsewhere (a restored backup): redraw the setup screen.
    refresh() { if (root.querySelector('[data-role="start"]')) renderSetup(); },
  };
}
