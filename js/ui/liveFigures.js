// The Live Figures in the Learn tab: a chooser, and the chosen figure with its
// sliders, drag handles and results. What each one shows is in js/live/figures.js.
import { LIVE_FIGURES } from '../live/figures.js';
import { SUBJECTS } from '../engine/exam.js';

const decimals = (step) => (String(step).split('.')[1] || '').length;
const shown = (value, { step, unit }) => `${value.toFixed(decimals(step)).replace('-', '−')}${unit && unit !== '°' && unit !== '%' ? ' ' : ''}${unit}`;

// Rounds to the slider's step and keeps every value inside its limits.
export function settle(def, vars) {
  const fit = (v) => Object.fromEntries(Object.entries(def.vars).map(([k, { min, max, step }]) => [k, Number(Math.min(max, Math.max(min, min + Math.round((v[k] - min) / step) * step)).toFixed(decimals(step)))]));
  const once = fit({ ...def.start, ...vars });
  return def.tidy ? def.tidy(once) : once;
}

export function mountLiveFigures(root, { onPractise }) {
  let def; let vars;
  const el = (role) => root.querySelector(`[data-role="${role}"]`);
  root.innerHTML = `
    <div class="live-subjects" role="group" aria-label="Subject">${SUBJECTS.map((s) => `<button type="button" data-live-subject="${s}">${s}<small>${LIVE_FIGURES.filter((d) => d.subject === s).length}</small></button>`).join('')}</div>
    <div class="live-picker" role="group" aria-label="Choose a figure">${LIVE_FIGURES.map((d) => `<button type="button" data-live="${d.id}">${d.name}</button>`).join('')}</div>
    <div data-role="live-body"></div>`;

  function render() {
    const r = def.solve(vars);
    el('figure').innerHTML = def.figure(vars, r);
    for (const [key, v] of Object.entries(def.vars)) {
      const input = root.querySelector(`#live-${key}`);
      input.value = String(vars[key]);
      input.setAttribute('aria-valuetext', shown(vars[key], v));
      root.querySelector(`output[for="live-${key}"]`).textContent = shown(vars[key], v);
    }
    root.querySelectorAll('.stat').forEach((stat, i) => {
      const [label, text, kind] = def.stats(vars, r)[i];
      stat.className = `stat${kind ? ` stat-${kind}` : ''}`;
      stat.innerHTML = `<dt>${label}</dt><dd>${text}</dd>`;
    });
    el('look').textContent = def.look(vars, r);
  }
  const change = (part) => { vars = settle(def, { ...vars, ...part }); render(); };

  function show(id) {
    def = LIVE_FIGURES.find((d) => d.id === id) || LIVE_FIGURES[0];
    vars = { ...def.start };
    for (const b of root.querySelectorAll('[data-live]')) {
      b.setAttribute('aria-pressed', String(b.dataset.live === def.id));
      b.hidden = LIVE_FIGURES.find((d) => d.id === b.dataset.live).subject !== def.subject;
    }
    for (const b of root.querySelectorAll('[data-live-subject]')) b.setAttribute('aria-pressed', String(b.dataset.liveSubject === def.subject));
    el('live-body').innerHTML = `
      <p class="live-hint">${def.hint}</p>
      <div class="live-figure paper" data-role="figure"></div>
      <div class="live-controls">${Object.entries(def.vars).map(([key, v]) => `<div class="control">
        <label for="live-${key}">${v.label}</label>
        <input id="live-${key}" type="range" min="${v.min}" max="${v.max}" step="${v.step}">
        <output for="live-${key}"></output>
      </div>`).join('')}</div>
      <dl class="stat-row live-stats">${'<div class="stat"></div>'.repeat(4)}</dl>
      <p class="live-look" data-role="look"></p>
      <div class="live-actions">
        <button type="button" class="btn" data-role="live-reset">Reset to starting values</button>
        <button type="button" class="btn" data-role="live-practise">Practise this topic</button>
      </div>`;
    for (const key of Object.keys(def.vars)) root.querySelector(`#live-${key}`).addEventListener('input', (e) => change({ [key]: Number(e.target.value) }));
    el('live-reset').addEventListener('click', () => { vars = { ...def.start }; render(); });
    el('live-practise').addEventListener('click', () => onPractise(def.subject, def.topic));

    // Dragging: the container owns the gesture, because the SVG inside is
    // redrawn on every move. Only a press on a handle starts it.
    const figure = el('figure');
    let dragging = null;
    figure.addEventListener('pointerdown', (e) => {
      const grip = e.target.closest && e.target.closest('[data-drag]');
      if (!grip) return;
      dragging = grip.dataset.drag;
      figure.classList.add('is-dragging');
      if (figure.setPointerCapture) figure.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    figure.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const svg = figure.querySelector('svg'); const box = svg.getBoundingClientRect(); const k = svg.viewBox.baseVal.width / box.width;
      change(def.drag[dragging]((e.clientX - box.left) * k, (e.clientY - box.top) * k, vars, def.solve(vars)));
    });
    const end = () => { dragging = null; figure.classList.remove('is-dragging'); };
    figure.addEventListener('pointerup', end);
    figure.addEventListener('pointercancel', end);
    render();
  }

  for (const b of root.querySelectorAll('[data-live]')) b.addEventListener('click', () => show(b.dataset.live));
  for (const b of root.querySelectorAll('[data-live-subject]')) b.addEventListener('click', () => show(LIVE_FIGURES.find((d) => d.subject === b.dataset.liveSubject).id));
  show(LIVE_FIGURES[0].id);
  return { show, change, get id() { return def.id; }, getVars: () => ({ ...vars }) };
}
