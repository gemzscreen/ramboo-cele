// The Live Figures page: a gallery, and the chosen figure with its sliders, drag handles and results, a chart of how a
// result changes, a challenge, a prediction and where the thing is met in practice. What each figure shows is in
// js/live/figures.js and js/live/context.js; the questions come from js/live/explore.js.
import { LIVE_FIGURES } from '../live/figures.js';
import { LIVE_GROUPS, placeOf } from '../live/groups.js';
import { LIVE_CONTEXT } from '../live/context.js';
import { LIVE_VERDICTS, LEVELS } from '../live/verdicts.js';
import { icon } from './icons.js';
import { settle, sweep, movingResults, numbersOf, makeChallenge, makePrediction, meets } from '../live/explore.js';
import { figLiveChart, chartValue } from '../figures/liveChart.js';
import { SUBJECTS } from '../engine/exam.js';
import { createRng, randomSeed } from '../engine/rng.js';

export { settle };
// The three board subjects, then Plumbing: figures only, with no problems behind them.
export const LIVE_SUBJECTS = [...SUBJECTS, 'Plumbing'];
const ALL = 'All topics';
export const LIVE_KEY = 'ramboo-cele.live';
const decimals = (step) => (String(step).split('.')[1] || '').length;
const shown = (value, { step, unit }) => `${value.toFixed(decimals(step)).replace('-', '−')}${unit && unit !== '°' && unit !== '%' ? ' ' : ''}${unit}`;
const NAMES = { more: 'It goes up', same: 'It stays the same', less: 'It goes down' };

// Dragging: the container owns the gesture, because the SVG inside is redrawn
// on every move. Only a press that `grab` accepts starts it.
function gesture(box, begin, grab, move) {
  let held = null;
  const place = (e) => { const svg = box.querySelector('svg'); const b = svg.getBoundingClientRect(); const k = svg.viewBox.baseVal.width / b.width; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
  box.addEventListener('pointerdown', (e) => {
    held = grab(e);
    if (held === null) return;
    begin(); box.classList.add('is-dragging');
    if (box.setPointerCapture) box.setPointerCapture(e.pointerId);
    e.preventDefault();
    move(held, ...place(e), true);
  });
  box.addEventListener('pointermove', (e) => { if (held !== null) move(held, ...place(e), false); });
  const end = () => { held = null; box.classList.remove('is-dragging'); };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
}
const handleOf = (e) => e.target.closest?.('[data-drag]')?.dataset.drag ?? null;

// What the result means in the real world: a mark, a headline and a sentence. When it turns to a failure, the drawing gives a jolt.
export function paintVerdict(line, stage, def, vars, r) {
  const [level, head, text] = LIVE_VERDICTS[def.id](vars, r);
  if (level === 'fail' && line.dataset.level && line.dataset.level !== 'fail') { stage.classList.remove('is-failing'); void stage.offsetWidth; stage.classList.add('is-failing'); }
  line.dataset.level = level; line.className = `verdict is-${level}`;
  if (!line.firstChild) line.innerHTML = '<p class="verdict-head"><span class="verdict-mark"></span><span><span class="visually-hidden" data-role="verdict-level"></span><strong role="status"></strong></span></p><p class="verdict-text"></p>';
  const [mark, word, title, body] = ['.verdict-mark', '[data-role="verdict-level"]', 'strong', '.verdict-text'].map((q) => line.querySelector(q));
  if (mark.dataset.level !== level) { mark.dataset.level = level; mark.innerHTML = icon(level); word.textContent = `${LEVELS[level]}: `; }
  if (title.textContent !== head) title.textContent = head;
  if (body.textContent !== text) body.textContent = text;
}

// One figure with its handles and its verdict, for the Home page.
export function mountLiveTeaser(box, line, id) {
  const def = LIVE_FIGURES.find((d) => d.id === id); let vars = { ...def.start };
  const draw = () => { const r = def.solve(vars); box.innerHTML = def.figure(vars, r); paintVerdict(line, box, def, vars, r); };
  gesture(box, () => {}, handleOf, (name, x, y, start) => { if (!start) { vars = settle(def, { ...vars, ...def.drag[name](x, y, vars, def.solve(vars)) }); draw(); } });
  draw();
}

export function mountLiveFigures(root, { onPractise, storage = null, seed = randomSeed() }) {
  const win = root.ownerDocument.defaultView;
  const rng = createRng(seed);
  const byId = new Map(LIVE_FIGURES.map((d) => [d.id, d]));
  const card = (id) => `<button type="button" class="live-card" data-live="${id}"><span class="live-thumb paper" aria-hidden="true"></span><span class="live-name">${byId.get(id).name}</span></button>`;
  // The topic that is open in each subject; it stays when a figure is closed or the subject is changed.
  const topics = Object.fromEntries(LIVE_SUBJECTS.map((s) => [s, LIVE_GROUPS[s][0].name]));
  let def = null; let vars; let first; let subject = SUBJECTS[0];
  let chart; let challenge; let guess; let streak = 0; let motion = null; let paused = false;
  const el = (role) => root.querySelector(`[data-role="${role}"]`);
  const known = new Set(LIVE_FIGURES.map((d) => d.id));
  const solved = new Set((() => { try { return JSON.parse(storage?.getItem(LIVE_KEY) || '[]').filter((id) => known.has(id)); } catch { return []; } })());
  const remember = () => { try { storage?.setItem(LIVE_KEY, JSON.stringify([...solved])); } catch { /* not saved: lasts for this visit */ } };

  root.innerHTML = `
    <div data-role="live-gallery">
      <div class="live-subjects" role="group" aria-label="Subject">${LIVE_SUBJECTS.map((s) => `<button type="button" data-live-subject="${s}">${s}<small>${LIVE_FIGURES.filter((d) => d.subject === s).length}</small></button>`).join('')}</div>
      ${LIVE_SUBJECTS.map((s) => `<div class="live-topics" role="group" aria-label="Topic in ${s}" data-topics-of="${s}">${[...LIVE_GROUPS[s], { name: ALL, ids: LIVE_FIGURES.filter((d) => d.subject === s) }].map((t) => `<button type="button" data-live-topic="${t.name}">${t.name}<small>${t.ids.length}</small></button>`).join('')}</div>`).join('')}
      ${LIVE_SUBJECTS.map((s) => LIVE_GROUPS[s].map((t) => `<section class="live-topic" data-topic-of="${s}" data-topic="${t.name}"><h2>${t.name}</h2><div class="live-parts">${t.parts.map((p) => `<div class="live-part" style="--n:${Math.min(5, p.ids.length)}"><h3>${p.name}</h3><div class="live-gallery">${p.ids.map(card).join('')}</div></div>`).join('')}</div></section>`).join('')).join('')}
      <p class="live-score" data-role="live-score"></p>
    </div>
    <div data-role="live-body" hidden></div>`;

  // ---------- Gallery ----------
  function gallery(name = subject) {
    stop(); subject = name;
    const topic = topics[subject];
    for (const box of root.querySelectorAll('[data-topics-of]')) { box.hidden = box.dataset.topicsOf !== subject; for (const b of box.children) b.setAttribute('aria-pressed', String(b.dataset.liveTopic === topics[box.dataset.topicsOf])); }
    for (const box of root.querySelectorAll('[data-topic-of]')) box.hidden = box.dataset.topicOf !== subject || (topic !== ALL && box.dataset.topic !== topic);
    for (const b of root.querySelectorAll('[data-live]')) {
      const d = byId.get(b.dataset.live);
      b.hidden = b.closest('[data-topic-of]').hidden;
      b.classList.toggle('is-solved', solved.has(d.id));
      const thumb = b.firstElementChild;
      if (!b.hidden && !thumb.firstChild) thumb.innerHTML = d.figure(d.start, d.solve(d.start)).replace(/data-drag="[^"]*"/g, '').replace('role="img"', '');
    }
    for (const b of root.querySelectorAll('[data-live-subject]')) b.setAttribute('aria-pressed', String(b.dataset.liveSubject === subject));
    el('live-score').innerHTML = `<strong>Challenges you have solved: ${solved.size} of ${LIVE_FIGURES.length}.</strong> <span class="live-mark">✓ Solved</span> on a card means that you solved the challenge of that figure. It does not mean that the figure is verified. Every figure passes the same automatic tests before it is published, with or without the mark.`;
    el('live-gallery').hidden = false; el('live-body').hidden = true;
  }

  // ---------- Motion: a slider that plays, or a move to given values ----------
  const still = () => !win.requestAnimationFrame || Boolean(win.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  function stop() {
    if (motion) win.cancelAnimationFrame(motion);
    motion = null;
    for (const b of root.querySelectorAll('[data-play]')) { b.setAttribute('aria-pressed', 'false'); b.textContent = '▶'; }
  }
  function run(ms, step, done = () => {}) {
    stop();
    if (still()) { step(1); done(); return; }
    let begin = null;
    const tick = (now) => {
      begin ??= now; const t = Math.min(1, (now - begin) / ms);
      step(t);
      if (t < 1) motion = win.requestAnimationFrame(tick); else { motion = null; done(); }
    };
    motion = win.requestAnimationFrame(tick);
  }
  const moveTo = (goal, done) => { const from = { ...vars }; run(900, (t) => { const e = t * t * (3 - 2 * t); put(t === 1 ? goal : Object.fromEntries(Object.keys(goal).map((k) => [k, from[k] + e * (goal[k] - from[k])]))); }, done); };
  // From where the slider is to its end, back to its start and home again.
  function play(key, button) {
    if (button.getAttribute('aria-pressed') === 'true') { stop(); return; }
    const { min, max } = def.vars[key]; const at = vars[key]; const base = { ...vars }; const way = 2 * (max - min); const lead = at - min;
    run(6500, (t) => { const d = (lead + t * way) % way; put({ ...base, [key]: t === 1 ? at : min + (d <= max - min ? d : way - d) }); }, stop);
    if (motion) { button.setAttribute('aria-pressed', 'true'); button.textContent = '■'; }
  }

  // ---------- The figure ----------
  function render() {
    const r = def.solve(vars);
    const box = el('figure'); box.innerHTML = def.figure(vars, r);
    box.style.setProperty('--now', `-${((win.performance?.now() ?? 0) / 1000).toFixed(3)}s`); // moving water goes on where it was
    const beads = Boolean(box.querySelector('.fig-flow, .fig-spin, .fig-drift')); const halt = el('live-pause'); halt.hidden = !beads && !paused; box.classList.toggle('is-paused', paused);
    const [, , w, h] = box.firstElementChild.getAttribute('viewBox').split(' '); box.style.setProperty('--fit', (w / h).toFixed(3));
    paintVerdict(el('verdict'), box, def, vars, r);
    for (const [key, v] of Object.entries(def.vars)) {
      const input = root.querySelector(`#live-${key}`);
      input.value = String(vars[key]);
      input.setAttribute('aria-valuetext', shown(vars[key], v));
      root.querySelector(`output[for="live-${key}"]`).textContent = shown(vars[key], v);
    }
    root.querySelectorAll('.live-stats .stat').forEach((stat, i) => {
      const [label, text, kind] = def.stats(vars, r)[i];
      stat.className = `stat${kind ? ` stat-${kind}` : ''}`;
      stat.innerHTML = `<dt>${label}</dt><dd>${text}</dd><dd class="stat-was">${text === first[i][1] ? '' : `was ${first[i][1]}`}</dd>`;
    });
    el('look').innerHTML = def.look(vars, r);
    renderChart();
    checkChallenge();
  }
  const put = (part) => { vars = settle(def, { ...vars, ...part }); render(); };
  const change = (part) => { stop(); put(part); };

  function renderChart() {
    const v = def.vars[chart.key]; const [label] = def.stats(vars, def.solve(vars))[chart.stat];
    el('chart').innerHTML = figLiveChart({ points: sweep(def, vars, chart.key, chart.stat), now: [vars[chart.key], numbersOf(def, vars)[chart.stat]], xName: v.label, yName: label, xEnds: [shown(v.min, v), shown(v.max, v)], min: v.min, max: v.max });
  }

  // ---------- Challenge ----------
  function newChallenge() {
    challenge = makeChallenge(def, vars, rng);
    const box = el('challenge');
    if (!challenge) { box.innerHTML = '<p>Move the sliders first, then ask for a challenge.</p><div class="lab-actions"><button type="button" class="btn btn-small" data-role="challenge-new">New challenge</button></div>'; } else {
      box.innerHTML = `<p>Use the sliders or handles to make <strong>${challenge.label}</strong> equal to <strong class="lab-goal">${challenge.text}</strong>. Within 2% counts.</p>
        <p class="lab-meter" role="status" data-role="challenge-now"></p>
        <div class="lab-actions"><button type="button" class="btn btn-small" data-role="challenge-new">New challenge</button><button type="button" class="btn btn-small btn-quiet" data-role="challenge-show">Show me one way</button></div>`;
      el('challenge-show').addEventListener('click', () => { challenge.told = true; moveTo(challenge.answer); });
    }
    el('challenge-new').addEventListener('click', () => { stop(); newChallenge(); checkChallenge(); });
  }
  function checkChallenge() {
    const line = el('challenge-now');
    if (!challenge || !line) return;
    const value = numbersOf(def, vars)[challenge.stat]; const text = def.stats(vars, def.solve(vars))[challenge.stat][1];
    if (!challenge.done && meets(value, challenge.target)) {
      challenge.done = true;
      if (!challenge.told) { solved.add(def.id); remember(); }
    }
    const next = challenge.done ? (challenge.told ? `This is one way: ${text}. Try the next one yourself.` : '✓ Solved. There is often more than one way to get there.')
      : value === null ? `Now: ${text}.` : `Now ${text}: ${value < challenge.target ? 'too low' : 'too high'}.`;
    if (line.textContent !== next) line.textContent = next;
    line.classList.toggle('is-done', Boolean(challenge.done && !challenge.told));
  }

  // ---------- Prediction ----------
  function newGuess() {
    guess = makePrediction(def, vars, rng);
    const box = el('predict');
    if (!guess) { box.innerHTML = '<p>Move a slider away from its end, then try again.</p><div class="lab-actions"><button type="button" class="btn btn-small" data-role="predict-new">New question</button></div>'; } else {
      const v = def.vars[guess.key];
      box.innerHTML = `<p><strong>${v.label}</strong> ${guess.up ? 'goes up' : 'goes down'} from ${shown(vars[guess.key], v)} to ${shown(guess.after[guess.key], v)}, and nothing else changes. What happens to the size of <strong>${guess.label}</strong>, now ${guess.before}?</p>
        <div class="lab-actions">${Object.entries(NAMES).map(([k, name]) => `<button type="button" class="btn btn-small" data-guess="${k}">${name}</button>`).join('')}</div>
        <p class="lab-meter" role="status" data-role="predict-now"></p>`;
      for (const b of box.querySelectorAll('[data-guess]')) b.addEventListener('click', () => answerGuess(b));
    }
    el('predict-new')?.addEventListener('click', newGuess);
  }
  function answerGuess(button) {
    const right = button.dataset.guess === guess.answer; streak = right ? streak + 1 : 0;
    const box = el('predict'); const asked = guess;
    for (const b of box.querySelectorAll('[data-guess]')) { b.disabled = true; if (b.dataset.guess === asked.answer) b.classList.add('is-approved'); else if (b === button) b.classList.add('is-fix'); }
    const line = el('predict-now');
    line.classList.toggle('is-done', right);
    line.textContent = `${right ? 'Right.' : 'Not this time.'} ${asked.answer === 'same' ? `It stays at ${asked.later}` : `It goes from ${asked.before} to ${asked.later}`}.${streak > 1 ? ` ${streak} in a row.` : ''}`;
    line.insertAdjacentHTML('afterend', '<div class="lab-actions"><button type="button" class="btn btn-small" data-role="predict-new">Next question</button></div>');
    el('predict-new').addEventListener('click', () => { newGuess(); root.querySelector('[data-guess]')?.focus(); });
    // The start values may have moved since the question was asked; the answer is shown from the values it was asked for.
    moveTo(asked.after);
  }

  // ---------- Opening a figure ----------
  function show(id) {
    stop();
    def = byId.get(id) || LIVE_FIGURES[0];
    subject = def.subject; vars = { ...def.start }; first = def.stats(vars, def.solve(vars)); streak = 0;
    const moving = movingResults(def, vars); const keys = Object.keys(def.vars); const stats = moving.length ? moving : [0];
    chart = { key: keys[0], stat: stats[0] };
    // Open the chart on a pair that moves.
    outer: for (const key of keys) for (const stat of stats) { const ys = sweep(def, vars, key, stat, 6).map((p) => p[1]); if (new Set(ys).size > 2) { chart = { key, stat }; break outer; } }
    // Previous and next follow the order of the page. The topic of the figure is the one that is open on the way back.
    const place = placeOf(def.id); if (topics[subject] !== ALL) topics[subject] = place.topic;
    const mates = LIVE_GROUPS[subject].flatMap((t) => t.ids).map((x) => byId.get(x)); const at = mates.indexOf(def); const context = LIVE_CONTEXT[def.id];
    const near = (step) => mates[(at + step + mates.length) % mates.length];
    el('live-body').innerHTML = `
      <div class="live-top">
        <p class="live-path">${place.topic} › ${place.part}</p>
        <button type="button" class="btn btn-small" data-role="live-all">All figures</button>
        <h2 class="live-title" tabindex="-1" data-role="live-title">${def.name}</h2>
        <span class="live-step"><button type="button" class="btn btn-small" data-step="-1" aria-label="Previous figure: ${near(-1).name}">‹</button><button type="button" class="btn btn-small" data-step="1" aria-label="Next figure: ${near(1).name}">›</button></span>
      </div>
      <div class="live-stage">
        <div class="live-canvas">
          <p class="live-hint">${def.hint}</p>
          <div class="live-view"><div class="live-figure paper" data-role="figure"></div><div class="verdict" data-role="verdict"></div></div>
          <dl class="stat-row live-stats">${'<div class="stat"></div>'.repeat(4)}</dl>
        </div>
        <div class="live-side">
          <div class="live-controls">${Object.entries(def.vars).map(([key, v]) => `<div class="control has-play">
            <label for="live-${key}">${v.label}</label>
            <input id="live-${key}" type="range" min="${v.min}" max="${v.max}" step="${v.step}">
            <output for="live-${key}"></output>
            <button type="button" class="play" data-play="${key}" aria-pressed="false" aria-label="Play ${v.label}" title="Play">▶</button>
          </div>`).join('')}</div>
          <p class="live-look" data-role="look"></p>
          <div class="live-actions">
            <button type="button" class="btn" data-role="live-reset">Reset</button>
            <button type="button" class="btn" data-role="live-pause" aria-pressed="${paused}" hidden>${paused ? 'Move the water' : 'Stop the water'}</button>
            ${def.topic ? '<button type="button" class="btn" data-role="live-practise">Practise this topic</button>' : ''}
          </div>
        </div>
      </div>
      <div class="lab">
        <section class="lab-card"><h3>Challenge</h3><div data-role="challenge"></div></section>
        <section class="lab-card"><h3>Predict</h3><div data-role="predict"></div></section>
        <section class="lab-card lab-chart"><h3>How it changes</h3>
          <div class="lab-picks"><label>Show <select data-role="chart-stat">${stats.map((i) => `<option value="${i}"${i === chart.stat ? ' selected' : ''}>${first[i][0]}</option>`).join('')}</select></label>
          <label>against <select data-role="chart-key">${keys.map((k) => `<option value="${k}"${k === chart.key ? ' selected' : ''}>${def.vars[k].label}</option>`).join('')}</select></label></div>
          <div class="paper live-chart" data-role="chart"></div></section>
        <section class="lab-card"><h3>On a real job</h3><p>${context.seen}</p>
          <h4>Formulas behind it</h4><ul class="lab-rules">${context.rules.map((x) => `<li>${x}</li>`).join('')}</ul></section>
      </div>`;
    el('live-gallery').hidden = true; el('live-body').hidden = false;
    for (const key of keys) root.querySelector(`#live-${key}`).addEventListener('input', (e) => change({ [key]: Number(e.target.value) }));
    for (const b of root.querySelectorAll('[data-play]')) b.addEventListener('click', () => play(b.dataset.play, b));
    for (const b of root.querySelectorAll('[data-step]')) b.addEventListener('click', () => { const step = b.dataset.step; show(near(Number(step)).id); root.querySelector(`[data-step="${step}"]`).focus(); });
    el('live-all').addEventListener('click', () => { const id = def.id; gallery(); root.querySelector(`[data-live="${id}"]`).focus(); });
    el('live-reset').addEventListener('click', () => { stop(); vars = { ...def.start }; render(); });
    el('live-pause').addEventListener('click', (e) => { paused = !paused; e.currentTarget.setAttribute('aria-pressed', String(paused)); e.currentTarget.textContent = paused ? 'Move the water' : 'Stop the water'; render(); });
    el('live-practise')?.addEventListener('click', () => { stop(); onPractise(def.subject, def.topic); });
    el('chart-stat').addEventListener('change', (e) => { chart.stat = Number(e.target.value); renderChart(); });
    el('chart-key').addEventListener('change', (e) => { chart.key = e.target.value; renderChart(); });

    gesture(el('figure'), stop, handleOf, (name, x, y, start) => { if (!start) change(def.drag[name](x, y, vars, def.solve(vars))); });
    gesture(el('chart'), stop, () => chart.key, (key, x) => { const { min, max } = def.vars[key]; change({ [key]: chartValue(x, min, max) }); });

    challenge = null; newChallenge(); newGuess(); render();
  }
  function open(id) { show(id); el('live-title').focus({ preventScroll: true }); root.scrollIntoView?.({ block: 'start' }); }

  for (const b of root.querySelectorAll('[data-live]')) b.addEventListener('click', () => open(b.dataset.live));
  for (const b of root.querySelectorAll('[data-live-subject]')) b.addEventListener('click', () => gallery(b.dataset.liveSubject));
  for (const b of root.querySelectorAll('[data-live-topic]')) b.addEventListener('click', () => { topics[subject] = b.dataset.liveTopic; gallery(); });
  gallery();
  return { show, change, gallery, stop, solved, get id() { return def && def.id; }, getVars: () => ({ ...vars }), getChallenge: () => challenge, getGuess: () => guess };
}
