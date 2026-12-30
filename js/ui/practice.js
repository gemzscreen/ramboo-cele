// Runs a set in one of two modes on the same engine:
//   Practice — one item at a time, each answer checked on the spot, the worked
//              solution shown once a situation is finished.
//   Exam     — move freely between items and change answers; nothing is checked
//              until the set is submitted; key and solutions at the end.
// Board pacing sets the timer in both. A mock set runs for hours, so it is
// saved on the device as it goes and can be resumed after the page is closed.
import { assembleSet, gradeSet, poolFor, topicsFor, topicTemplates, mistakeTemplates, outstandingMistakes, unitKey, secondsPerItem, drillItems, packSet, unpackSet, DRILLS, SUBJECTS, UNIT_FORMAT } from '../engine/exam.js';
import { createTimer, formatClock } from '../engine/timer.js';
import { withUnit } from '../engine/format.js';
import { randomSeed } from '../engine/rng.js';
import { TREND_SHARE, TREND_DEFINITIONS, TREND_SITTINGS } from '../engine/trend.js';
import { offerCalculator } from './calculator.js';
import { templateById } from '../engine/bank.js';
import { problemsHere, whenProblems } from '../engine/problems.js';

const SAVE_EVERY_MS = 5000;
const LONG_SET = 15; // items; above this the exam navigator folds away
const LETTERS = ['A', 'B', 'C', 'D'];
const MODES = {
  practice: { label: 'Practice', hint: 'check each answer' },
  exam: { label: 'Exam', hint: 'answers at the end' },
};

const duration = (sec) => {
  const s = Math.round(sec);
  const m = Math.floor(s / 60);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : m > 0 ? `${m} min ${s % 60} s` : `${s} s`;
};

export function mountPractice(root, { templates, store, win, onSaved = () => {}, onLecture = () => {} }) {
  const state = { view: 'setup', subject: 'PSAD', drill: 'quick', mode: 'practice', source: 'all', topics: new Set() };
  let set; let answers; let checked; let q; let selected; let timer; let tick; let paused; let confirming; let timeUp; let navOpen; let savedAt;
  let dropping = false; // the setup screen is asking whether to discard the unfinished mock
  let showAll = false; // results: every item, or only the missed ones
  let lost = false; // a saved mock was found but could not be brought back

  const sizeLabel = (subject, drill) => {
    if (DRILLS[drill].boardLength) return `${drillItems(subject, drill)} items`;
    const n = DRILLS[drill].units[subject];
    return UNIT_FORMAT[subject] === 'situation'
      ? `${n} situation${n > 1 ? 's' : ''} (${n * 3} items)`
      : `${n} items`;
  };
  const isExam = () => state.mode === 'exam';
  const on = (role, fn) => { for (const el of root.querySelectorAll(`[data-role="${role}"]`)) el.addEventListener('click', fn); };
  const focusRole = (role) => { const el = root.querySelector(`[data-role="${role}"]`); if (el) el.focus(); };
  const focusChoice = () => {
    const el = root.querySelector('input[name="practice-choice"]:checked') || root.querySelector('input[name="practice-choice"]');
    if (el) el.focus({ preventScroll: true });
  };
  // Brings the top of the problem into view; on a phone, for the next item of
  // a situation already read, the item itself.
  const toProblem = (sameSituation) => {
    const narrow = win.matchMedia?.('(max-width: 899px)').matches;
    (sameSituation && narrow ? root.querySelector('.q-answer') : root).scrollIntoView?.({ block: 'start' });
  };

  // The templates a set draws from: the whole subject, the chosen topics, or
  // only the problem types with outstanding mistakes. Topic ids carry their
  // subject, so the ticks of the other subjects are kept but do not count.
  const source = () => (state.drill === 'mock' && state.source !== 'trend' ? 'all' : state.source); // a mock covers the whole subject
  const currentPool = () => {
    if (source() === 'mistakes') return mistakeTemplates(state.subject, templates, store.getMistakes());
    if (source() === 'topics') return topicTemplates(state.subject, templates, state.topics);
    return poolFor(state.subject, templates);
  };

  // ---------- The unfinished mock ----------
  const isMock = () => set.drill === 'mock';
  function keep() {
    if (state.view !== 'question' || !isMock()) return;
    savedAt = win.Date.now();
    store.saveRunning(packSet(set, { mode: state.mode, answers, checked, q, usedSec: timer.elapsedSec(), at: savedAt }));
  }
  function unfinished() {
    const saved = store.getRunning();
    if (!saved || !problemsHere()) return null;
    const run = unpackSet(saved, templates);
    if (!run) { store.clearRunning(); lost = true; }
    return run;
  }
  const resume = () => whenProblems(resumeNow);
  function resumeNow() {
    const run = unfinished();
    if (!run) { renderSetup(); return; }
    ({ set, answers, checked, q } = run);
    Object.assign(state, { subject: set.subject, drill: set.drill, mode: run.mode });
    begin(run.usedSec);
  }

  // ---------- Setup ----------
  function renderSetup() {
    const toFix = outstandingMistakes(state.subject, templates, store.getMistakes());
    if (toFix === 0 && state.source === 'mistakes') state.source = 'all';
    const pool = currentPool();
    const topics = topicsFor(state.subject, templates);
    const picked = topics.filter((t) => state.topics.has(t.id)).length;
    const types = (count) => `${count} problem type${count === 1 ? '' : 's'}`;
    const history = store.getHistory();
    const last = history.at(-1);
    const n = drillItems(state.subject, state.drill);
    const mock = state.drill === 'mock';
    const run = unfinished();
    const blocked = mock && run !== null;
    const radios = (name, options, current) => options.map(([value, label, hint, disabled]) =>
      `<label${disabled ? ' class="is-disabled"' : ''}><input type="radio" name="${name}" value="${value}"${value === current ? ' checked' : ''}${disabled ? ' disabled' : ''}><span>${label}${hint ? `<small>${hint}</small>` : ''}</span></label>`).join('');

    root.innerHTML = `
      <div class="practice-setup">
        <div class="setup-choices">
        ${run ? `<div class="practice-confirm" data-role="unfinished">
          <p>${dropping ? 'Discard this mock set? Its answers will be lost.' : `You have an unfinished ${run.set.subject} mock set: ${run.answers.filter((a) => a !== null).length} of ${run.set.questions.length} items answered, ${duration(run.set.timeLimitSec - run.usedSec)} left.`}</p>
          <div class="live-actions">${dropping ? `
            <button type="button" class="btn btn-danger" data-role="drop-yes">Discard</button>
            <button type="button" class="btn" data-role="drop-no">Keep it</button>` : `
            <button type="button" class="btn btn-primary" data-role="resume">Resume</button>
            <button type="button" class="btn btn-quiet" data-role="drop">Discard</button>`}
          </div>
        </div>` : lost ? '<p class="practice-info" data-role="lost">An unfinished mock set could not be brought back, because the app was updated or the saved copy was damaged.</p>' : ''}
        <fieldset class="segmented">
          <legend>Subject</legend>
          ${radios('practice-subject', SUBJECTS.map((s) => [s, s]), state.subject)}
        </fieldset>
        <fieldset class="segmented">
          <legend>Size</legend>
          ${radios('practice-drill', Object.keys(DRILLS).map((d) => [d, DRILLS[d].label, sizeLabel(state.subject, d)]), state.drill)}
        </fieldset>
        <fieldset class="segmented">
          <legend>Mode</legend>
          ${radios('practice-mode', Object.keys(MODES).map((m) => [m, MODES[m].label, MODES[m].hint]), state.mode)}
        </fieldset>
        <fieldset class="segmented">
          <legend>Problems</legend>
          ${radios('practice-source', [
            ['all', 'All', types(poolFor(state.subject, templates).length)],
            ['trend', 'Board trend', 'by past frequency'],
            ...(mock ? [] : [['topics', 'By topic', picked ? `${picked} of ${topics.length} chosen` : 'choose topics'],
            ['mistakes', 'My mistakes', toFix ? `${toFix} item${toFix === 1 ? '' : 's'} to fix` : 'none to fix', toFix === 0]]),
          ], source())}
        </fieldset>
        ${source() === 'topics' ? `<fieldset class="topic-picker">
          <legend>Topics</legend>
          ${topics.map((t) => `<label><input type="checkbox" name="practice-topic" value="${t.id}"${state.topics.has(t.id) ? ' checked' : ''}><span>${t.name} <small>${types(t.types)}</small></span></label>`).join('')}
        </fieldset>` : ''}
        </div>
        <div class="setup-go">
        <p class="practice-info">Board pace for ${state.subject}: ${(secondsPerItem(state.subject) / 60).toFixed(1)} min per item, so this set allows <strong>${duration(n * secondsPerItem(state.subject))}</strong>. ${isExam()
          ? 'You can move between items and change answers; the key and solutions appear after you submit.'
          : 'Each answer is checked as you go.'}</p>
        ${source() === 'trend' ? `<p class="practice-info" data-role="trend-note">Topics come up about as often as they did in ${TREND_SITTINGS[state.subject].count} past sittings, ${TREND_SITTINGS[state.subject].from} to ${TREND_SITTINGS[state.subject].to}, by our own count. The problems are our own, and this does not predict the next board exam.</p>` : ''}
        ${mock
          ? `<p class="practice-info" data-role="mock-note">A full board-length set drawn from the whole of ${state.subject}. It is saved on this device as you go. If you close the page, the timer stops and you can resume later.${blocked ? ' Resume or discard your unfinished mock set before you start another.' : ''}</p>`
          : state.source === 'mistakes'
          ? '<p class="practice-info">Draws the problem types you missed, with new values. An item leaves your mistakes once you answer it correctly.</p>'
          : pool.length === 0 ? '<p class="practice-info" data-role="topic-note">Choose at least one topic to start.</p>'
          : (source() !== 'trend' && pool.length < DRILLS[state.drill].units[state.subject] ? `<p class="practice-info" data-role="topic-note">${state.source === 'topics' ? 'Your choice' : `The ${state.subject} bank`} has ${types(pool.length)} so far, so this set repeats ${pool.length === 1 ? 'it' : 'them'} with new values.</p>` : '')}
        <div class="live-actions practice-start">
          <button type="button" class="btn btn-primary" data-role="start"${pool.length && !blocked ? '' : ' disabled'}>Start ${MODES[state.mode].label.toLowerCase()}</button>
          ${history.length ? `<span class="practice-history">${history.length} set${history.length === 1 ? '' : 's'} done on this device. Last: ${last.subject} ${last.correct}/${last.total}.</span>` : ''}
        </div>
        </div>
      </div>`;
    const fields = { 'practice-subject': 'subject', 'practice-drill': 'drill', 'practice-mode': 'mode', 'practice-source': 'source' };
    for (const input of root.querySelectorAll('input[type="radio"]')) {
      input.addEventListener('change', () => {
        state[fields[input.name]] = input.value;
        if (input.name === 'practice-drill' && input.value === 'mock') state.mode = 'exam'; // a mock is an exam unless changed
        renderSetup();
        root.querySelector(`input[name="${input.name}"]:checked`).focus();
      });
    }
    for (const box of root.querySelectorAll('input[name="practice-topic"]')) {
      box.addEventListener('change', () => {
        if (box.checked) state.topics.add(box.value); else state.topics.delete(box.value);
        renderSetup();
        root.querySelector(`input[name="practice-topic"][value="${box.value}"]`).focus();
      });
    }
    on('start', start);
    on('resume', resume);
    on('drop', () => { dropping = true; renderSetup(); focusRole('drop-no'); });
    on('drop-no', () => { dropping = false; renderSetup(); focusRole('resume'); });
    on('drop-yes', () => { dropping = false; store.clearRunning(); renderSetup(); focusRole('start'); });
  }

  // ---------- Running a set ----------
  const start = () => whenProblems(startNow);
  function startNow() {
    if (state.view === 'question') return; // pressed twice while the problems were on their way
    if (state.drill === 'mock' && unfinished()) { renderSetup(); return; }
    set = assembleSet({ subject: state.subject, drill: state.drill, seed: randomSeed(), templates: currentPool(), avoid: store.getSeen(), shares: source() === 'trend' ? TREND_SHARE : null, definitionShares: TREND_DEFINITIONS, missed: source() === 'mistakes' ? store.getMistakes() : [] });
    set.source = source();
    store.addSeen(set.units.map(unitKey));
    answers = set.questions.map(() => null);
    checked = set.questions.map(() => false);
    q = 0;
    begin(0);
  }

  function begin(usedSec) {
    selected = null; paused = false; confirming = false; timeUp = false; navOpen = Boolean(win.matchMedia?.('(min-width: 900px)').matches); dropping = false; lost = false;
    timer = createTimer({ limitSec: set.timeLimitSec, usedSec, now: () => win.Date.now() });
    timer.start();
    tick = win.setInterval(onTick, 250);
    state.view = 'question';
    renderQuestion();
    focusChoice(); // the Start button is gone; put keyboard focus on the first choice
    toProblem(false);
  }

  function onTick() {
    if (state.view !== 'question') return;
    if (timer.expired()) { timeUp = true; finish(); return; }
    const clock = root.querySelector('[data-role="clock"]');
    if (clock) paintClock(clock);
    if (!paused && win.Date.now() - savedAt >= SAVE_EVERY_MS) keep();
  }

  function paintClock(clock) {
    const left = timer.remainingSec();
    const share = left / timer.limitSec;
    clock.textContent = formatClock(left);
    clock.classList.toggle('is-low', share <= 0.1 && share > 0.02);
    clock.classList.toggle('is-critical', share <= 0.02);
    const note = root.querySelector('[data-role="clock-note"]');
    if (note) note.textContent = share <= 0.02 ? 'Time almost up' : share <= 0.1 ? 'Under 10% of the time left' : '';
  }

  function goTo(index) {
    const sameSituation = set.questions[index].unit === set.questions[q].unit;
    q = index;
    selected = null;
    confirming = false;
    renderQuestion();
    focusChoice();
    toProblem(sameSituation);
  }

  // The answer sheet: one row of circles per item, shaded as on exam day. In
  // Exam mode a row leads to its item. In Practice mode it only shows the marks.
  function answerSheet(exam) {
    const row = (i) => {
      const { unit, item } = set.questions[i];
      const { choices, answerIndex } = set.units[unit].instance.items[item];
      return `<b>${i + 1}</b>${choices.map((c, j) => `<i class="bubble${answers[i] === j ? (checked[i] ? (j === answerIndex ? ' is-right' : ' is-wrong') : ' is-on') : checked[i] && j === answerIndex ? ' is-key' : ''}"></i>`).join('')}`;
    };
    const current = (i) => (i === q ? ' is-current' : '');
    if (exam) return `<nav class="item-nav" aria-label="Answer sheet">${set.questions.map((_, i) => `<button type="button" class="item-nav-btn${current(i)}${answers[i] !== null ? ' is-answered' : ''}" data-goto="${i}" aria-label="Item ${i + 1}, ${answers[i] !== null ? `answered ${LETTERS[answers[i]]}` : 'not answered'}"${i === q ? ' aria-current="true"' : ''}>${row(i)}</button>`).join('')}</nav>`;
    const done = checked.filter(Boolean).length;
    const right = set.questions.filter(({ unit, item }, i) => checked[i] && answers[i] === set.units[unit].instance.items[item].answerIndex).length;
    return `<div class="item-nav" role="img" aria-label="Answer sheet: ${done} of ${set.questions.length} items checked, ${right} correct">${set.questions.map((_, i) => `<span class="item-nav-btn${current(i)}">${row(i)}</span>`).join('')}</div>`;
  }

  function renderQuestion() {
    keep();
    const exam = isExam();
    const { unit, item } = set.questions[q];
    const u = set.units[unit];
    const it = u.instance.items[item];
    const template = templateById(u.templateId);
    const isSituation = u.instance.items.length > 1;
    const isChecked = checked[q]; // always false in Exam mode until submitted
    const chosen = exam || isChecked ? answers[q] : selected;
    const unitItems = set.questions.filter((x) => x.unit === unit).length;
    const unitDone = set.questions.every((x, i) => x.unit !== unit || checked[i]);
    const last = q === set.questions.length - 1;
    const unanswered = answers.filter((a) => a === null).length;

    const choices = it.choices.map((c, j) => {
      const cls = ['choice'];
      let mark = '';
      if (isChecked && c.correct) { cls.push('is-correct'); mark = '<span class="choice-mark">✓ Correct</span>'; }
      else if (isChecked && j === chosen) { cls.push('is-wrong'); mark = '<span class="choice-mark">✗ Your answer</span>'; }
      else if (!isChecked && j === chosen) cls.push('is-selected');
      return `<label class="${cls.join(' ')}">
          <input type="radio" name="practice-choice" value="${j}"${j === chosen ? ' checked' : ''}${isChecked ? ' disabled' : ''}>
          <span class="choice-letter">${LETTERS[j]}</span><span class="choice-text">${withUnit(c.text, it.unit)}</span>${mark}
        </label>`;
    }).join('');

    let feedback = '';
    if (isChecked) {
      const key = `${LETTERS[it.answerIndex]}, ${withUnit(it.answerText, it.unit)}`;
      feedback = answers[q] === it.answerIndex ? 'Correct.' : `Not quite. The answer is ${key}.`;
    }

    const long = set.questions.length > LONG_SET;
    const sheet = `<div class="q-sheet">${long
      ? `<details class="item-nav-fold"${navOpen ? ' open' : ''}><summary>Answer sheet: ${set.questions.length - unanswered} of ${set.questions.length} answered</summary>${answerSheet(exam)}</details>`
      : `<h3>Answer sheet</h3>${answerSheet(exam)}`}</div>`;
    const given = isSituation || u.instance.stem || template.figure;

    const endWord = exam ? 'Submit' : 'End set';
    const actions = exam ? `
            <button type="button" class="btn" data-role="prev"${q === 0 ? ' disabled' : ''}>Previous</button>
            <button type="button" class="btn${last ? '' : ' btn-primary'}" data-role="next"${last ? ' disabled' : ''}>Next</button>
            <button type="button" class="btn${last ? ' btn-primary' : ''} btn-end" data-role="end">Submit exam</button>` : `
            ${isChecked
              ? `<button type="button" class="btn btn-primary" data-role="next">${last ? 'See results' : 'Next item'}</button>`
              : `<button type="button" class="btn btn-primary" data-role="check"${selected === null ? ' disabled' : ''}>Check answer</button>`}
            <button type="button" class="btn btn-quiet" data-role="end">End set</button>`;

    root.innerHTML = `
      <div class="practice-bar">
        <span class="practice-progress">${set.subject} ${MODES[state.mode].label.toLowerCase()} · Item ${q + 1} of ${set.questions.length}</span>
        <span class="practice-clock"><span class="visually-hidden">Time left </span><span data-role="clock"></span></span>
        <button type="button" class="btn btn-small" data-role="pause">${paused ? 'Resume' : 'Pause'}</button>
      </div>
      <p class="practice-clock-note" data-role="clock-note" aria-live="polite"></p>
      ${paused ? `
        <div class="practice-paused">
          <p>Paused. The timer has stopped and the problem is hidden.</p>
          <div class="live-actions"><button type="button" class="btn btn-primary" data-role="pause">Resume</button></div>
        </div>` : `
        <div class="q-grid${given ? '' : ' q-single'}">
          ${given ? `<div class="q-given">
            ${isSituation ? `<p class="practice-unit">Situation ${unit + 1}, item ${item + 1} of ${unitItems}</p>` : ''}
            ${u.instance.stem ? `<p class="stem">${u.instance.stem}</p>` : ''}
            ${template.figure ? `<div class="sample-figure paper">${template.figure(u.instance.vars)}</div>` : ''}
          </div>` : ''}
          <div class="q-answer">
            <fieldset class="practice-item">
              <legend class="item-ask">${q + 1}. ${it.ask}</legend>
              <div class="choices">${choices}</div>
            </fieldset>
            ${exam ? '' : `<p class="practice-feedback${isChecked ? (answers[q] === it.answerIndex ? ' is-correct' : ' is-wrong') : ''}" role="status">${feedback}</p>`}
            ${isChecked && !unitDone ? '<p class="practice-info practice-later">The full solution appears after the last item of this situation.</p>' : ''}
            ${confirming ? `
            <div class="practice-confirm" role="alertdialog" aria-label="${endWord}?">
              <p>${exam
                ? (unanswered ? `Submit now? ${unanswered} item${unanswered === 1 ? ' is' : 's are'} not answered and will count as wrong.` : 'Submit now? All items are answered.')
                : 'End this set now? Unanswered items count as wrong.'}</p>
              <div class="live-actions">
                <button type="button" class="btn btn-danger" data-role="end-yes">${endWord}</button>
                <button type="button" class="btn" data-role="end-no">Keep going</button>
                <button type="button" class="btn btn-quiet" data-role="discard">Discard without saving</button>
              </div>
            </div>` : `<div class="live-actions q-actions">${actions}</div>`}
            ${sheet}
          </div>
        </div>
        ${isChecked && unitDone ? `<div class="solution"><h3>${u.concept ? 'Why' : 'Solution'}</h3><ol>${u.instance.solution.map((s) => `<li>${s}</li>`).join('')}</ol></div>${u.concept ? '' : '<div data-role="calculator"></div>'}` : ''}
      `}`;

    paintClock(root.querySelector('[data-role="clock"]'));
    const calculator = root.querySelector('[data-role="calculator"]');
    if (calculator) offerCalculator(calculator, template, u.instance.vars);
    on('pause', () => { paused = !paused; if (paused) timer.pause(); else timer.start(); renderQuestion(); focusRole('pause'); });
    on('check', () => { answers[q] = selected; checked[q] = true; renderQuestion(); root.querySelector('[data-role="next"]').focus({ preventScroll: true }); root.querySelector('.practice-feedback').scrollIntoView?.({ block: 'nearest' }); });
    on('next', () => { if (last) finish(); else goTo(q + 1); });
    on('prev', () => goTo(q - 1));
    on('end', () => { confirming = true; renderQuestion(); focusRole('end-no'); });
    on('end-no', () => { confirming = false; renderQuestion(); focusRole('end'); });
    on('end-yes', finish);
    on('discard', discard);
    const fold = root.querySelector('.item-nav-fold');
    if (fold) fold.addEventListener('toggle', () => { navOpen = fold.open; });
    for (const btn of root.querySelectorAll('[data-goto]')) btn.addEventListener('click', () => goTo(Number(btn.dataset.goto)));
    for (const input of root.querySelectorAll('input[name="practice-choice"]')) {
      input.addEventListener('change', () => {
        if (exam) answers[q] = Number(input.value); else selected = Number(input.value);
        renderQuestion();
        focusChoice();
      });
    }
  }

  function discard() {
    win.clearInterval(tick);
    if (isMock()) store.clearRunning();
    state.view = 'setup';
    renderSetup();
    focusRole('start');
  }

  // ---------- Results ----------
  function finish() {
    win.clearInterval(tick);
    timer.pause();
    if (isMock()) store.clearRunning();
    // Practice: only checked answers were submitted. Exam: every selection counts.
    const submitted = isExam() ? answers : answers.map((a, i) => (checked[i] ? a : null));
    const result = gradeSet(set, submitted);
    const seconds = Math.round(timer.elapsedSec());
    const ref = (p) => ({ templateId: p.templateId, seed: p.seed, item: p.mistakeItem });
    const outcome = store.saveResult(
      { at: win.Date.now(), subject: set.subject, drill: set.drill, mode: state.mode, source: set.source, correct: result.correct, total: result.total, seconds, topics: result.byTopicId },
      result.perItem.filter((p) => !p.isCorrect).map(ref),
      result.perItem.filter((p) => p.isCorrect).map(ref),
    );
    onSaved();
    const left = outstandingMistakes(set.subject, templates, store.getMistakes());
    const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
    const mistakeNote = [
      outcome.added ? `${plural(outcome.added, 'item')} added to your mistakes` : '',
      outcome.cleared ? `${plural(outcome.cleared, 'item')} cleared from your mistakes` : '',
    ].filter(Boolean).join('; ');
    state.view = 'results';
    const missedCount = result.total - result.correct;
    showAll = result.total <= LONG_SET || missedCount === 0; // a long set opens on what needs work
    const pct = Math.round((100 * result.correct) / result.total);

    const review = result.perItem.map((p, i) => {
      const it = set.units[p.unit].instance.items[p.item];
      const yours = p.chosen === null ? 'not answered' : `${LETTERS[p.chosen]}, ${withUnit(it.choices[p.chosen].text, it.unit)}`;
      return `<li class="${p.isCorrect ? 'is-correct' : 'is-wrong'}">
          <span class="review-mark">${p.isCorrect ? '✓' : '✗'}</span>
          <span class="review-ask">${i + 1}. ${it.ask}</span>
          <button type="button" class="link-btn" data-solution="${p.unit}" aria-label="Solution of item ${i + 1}">Solution</button>
          <span class="review-ans">${p.isCorrect ? `${withUnit(it.answerText, it.unit)}` : `Yours: ${yours}. Answer: ${LETTERS[p.answerIndex]}, ${withUnit(it.answerText, it.unit)}`}</span>
        </li>`;
    }).join('');

    let first = 1;
    const solutions = set.units.map((u, k) => {
      const count = set.questions.filter((x) => x.unit === k).length;
      const range = count > 1 ? `Situation ${k + 1} (items ${first}–${first + count - 1})` : `Item ${first}`;
      first += count;
      const template = templateById(u.templateId);
      const missed = result.perItem.some((p) => p.unit === k && !p.isCorrect);
      return `<details class="solution-fold" data-fold="${k}"${missed ? '' : ' data-right'}>
          <summary>${range}: ${u.concept ? 'question and reason' : 'problem and solution'}</summary>
          <p class="stem">${u.instance.stem || u.instance.items[0].ask}</p>
          ${template.figure ? `<div class="sample-figure paper">${template.figure(u.instance.vars)}</div>` : ''}
          <div class="solution"><ol>${u.instance.solution.map((s) => `<li>${s}</li>`).join('')}</ol></div>
        </details>`;
    }).join('');

    root.innerHTML = `
      <div class="practice-results">
        <p class="practice-unit">${set.subject} · ${DRILLS[set.drill].label} · ${MODES[state.mode].label}${set.source === 'mistakes' ? ' · my mistakes' : set.source === 'trend' ? ' · board trend' : ''}${timeUp ? ' · time ran out' : ''}</p>
        <dl class="stat-row stat-row-3">
          <div class="stat"><dt>Score</dt><dd>${result.correct} / ${result.total}</dd></div>
          <div class="stat"><dt>Percent</dt><dd>${pct}%</dd></div>
          <div class="stat"><dt>Time used</dt><dd>${formatClock(seconds)}</dd></div>
        </dl>
        <table class="topic-table">
          <caption>By topic</caption>
          <thead><tr><th scope="col">Topic</th><th scope="col">Correct</th></tr></thead>
          <tbody>${Object.entries(result.byTopicId).map(([id, t]) => `<tr><th scope="row"><button type="button" class="link-btn" data-topic="${id}">${t.name}</button></th><td>${t.correct} / ${t.total}</td></tr>`).join('')}</tbody>
        </table>
        <p class="practice-info practice-later">Choose a topic to read its lecture.</p>
        ${missedCount && result.correct ? `<fieldset class="segmented results-filter"><legend>Items to show</legend>
          <label><input type="radio" name="results-show" value="missed"${showAll ? '' : ' checked'}><span>Missed<small>${plural(missedCount, 'item')}</small></span></label>
          <label><input type="radio" name="results-show" value="all"${showAll ? ' checked' : ''}><span>All<small>${plural(result.total, 'item')}</small></span></label>
        </fieldset>` : ''}
        <ol class="review">${review}</ol>
        <div class="solution-folds">${solutions}</div>
        <p class="practice-info practice-later" data-role="mistake-note">${mistakeNote ? `${mistakeNote[0].toUpperCase()}${mistakeNote.slice(1)}. ` : ''}${left ? `${plural(left, 'item')} left to fix in ${set.subject}.` : `No mistakes left to fix in ${set.subject}.`}</p>
        ${outcome.saved ? '' : '<p class="practice-info practice-later">This browser is not allowing the app to save, so this result will be gone when you close the page.</p>'}
        <div class="live-actions">
          <button type="button" class="btn btn-primary" data-role="again">New set</button>
        </div>
      </div>`;
    const results = root.querySelector('.practice-results');
    const filter = () => results.classList.toggle('only-missed', !showAll);
    filter();
    for (const input of root.querySelectorAll('input[name="results-show"]')) input.addEventListener('change', () => { showAll = input.value === 'all'; filter(); });
    for (const b of root.querySelectorAll('[data-topic]')) b.addEventListener('click', () => onLecture(b.dataset.topic));
    for (const b of root.querySelectorAll('[data-solution]')) b.addEventListener('click', () => {
      const fold = root.querySelector(`[data-fold="${b.dataset.solution}"]`);
      fold.open = true;
      fold.querySelector('summary').focus({ preventScroll: true });
      fold.scrollIntoView?.({ block: 'start' });
    });
    on('again', () => { state.view = 'setup'; renderSetup(); focusRole('start'); });
    root.querySelector('[data-role="again"]').focus({ preventScroll: true });
    root.scrollIntoView?.({ block: 'start' }); // the score first, not the button at the end
  }

  win.addEventListener('pagehide', keep);
  renderSetup();
  return {
    getState: () => ({ ...state, set, q }),
    store,
    // Stored progress changed elsewhere (reset or restore): redraw the setup screen.
    refresh() { if (state.view === 'setup') renderSetup(); },
    // For the Home page: the set on screen now, or a mock saved earlier.
    status() {
      const brief = (s, a) => ({ subject: s.subject, answered: a.filter((x) => x !== null).length, total: s.questions.length });
      if (state.view === 'question') return { running: brief(set, answers), unfinished: null };
      const run = unfinished();
      return { running: null, unfinished: run && brief(run.set, run.answers) };
    },
    startQuick(subject) {
      if (state.view === 'question') return;
      Object.assign(state, { subject, drill: 'quick', mode: 'practice', source: 'all' });
      start();
    },
    resume() { if (state.view !== 'question') resume(); },
    // Sets up a quick drill on one topic, from a lecture or the study advice. A set in progress is
    // left alone; the caller still goes to the Test page, where it shows.
    chooseTopic(subject, topicId) {
      if (state.view !== 'question') {
        Object.assign(state, { view: 'setup', subject, drill: 'quick', source: 'topics', topics: new Set([topicId]) });
        renderSetup();
      }
    },
  };
}
