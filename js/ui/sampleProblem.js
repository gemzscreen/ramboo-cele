// Every problem type of the bank, one at a time: new values, key and solution,
// or the reader's own values. A type is found by subject, by topic or by words.
import { buildInstance } from '../engine/generator.js';
import { isConcept } from '../engine/concept.js';
import { offerCalculator } from './calculator.js';
import { withUnit } from '../engine/format.js';
import { createRng, randomSeed } from '../engine/rng.js';
import { SUBJECTS } from '../engine/exam.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function mountSampleProblem(root, templates, seed = randomSeed()) {
  let template = templates[0];
  let instance;
  let revealed = false;
  let subject = 'ALL';

  root.innerHTML = `
    <div class="type-bar">
      <p class="type-now" data-role="type-now" role="status"></p>
      <div class="type-moves">
        <button type="button" class="btn btn-primary btn-small" data-role="browse" aria-expanded="false" aria-controls="type-panel">Choose a type</button>
        <button type="button" class="btn btn-small" data-role="type-prev" aria-label="Previous problem type">‹</button>
        <button type="button" class="btn btn-small" data-role="type-next" aria-label="Next problem type">›</button>
        <button type="button" class="btn btn-small" data-role="type-any">Surprise me</button>
      </div>
    </div>
    <div class="type-panel" id="type-panel" hidden>
      <div class="type-find">
        <label class="sheet-search">Find a problem type <input type="search" data-role="type-search" autocomplete="off" placeholder="beam, footing, curve"></label>
        <div class="chips" role="group" aria-label="Subject">${['ALL', ...SUBJECTS].map((s) => `<button type="button" data-type-subject="${s}">${s === 'ALL' ? 'All' : s}</button>`).join('')}</div>
      </div>
      <p class="sheet-count" role="status" data-role="type-count"></p>
      <div data-role="type-list"></div>
    </div>
    <div data-role="body"></div>`;
  const el = (role) => root.querySelector(`[data-role="${role}"]`);
  const body = el('body');
  const panel = root.querySelector('.type-panel');

  // ---------- Finding a type ----------
  const matching = () => {
    const words = el('type-search').value.toLowerCase().split(/\s+/).filter(Boolean);
    return templates.filter((t) => (subject === 'ALL' || t.subject === subject) && words.every((w) => `${t.archetype} ${t.topic} ${t.subject}`.toLowerCase().includes(w)));
  };
  function list() {
    const found = matching(); const topics = new Map();
    for (const t of found) topics.set(t.topic_id, [...(topics.get(t.topic_id) || []), t]);
    for (const b of root.querySelectorAll('[data-type-subject]')) b.setAttribute('aria-pressed', String(b.dataset.typeSubject === subject));
    el('type-count').textContent = found.length ? `${found.length} problem type${found.length === 1 ? '' : 's'}` : 'No problem type has these words. Try fewer or shorter ones.';
    el('type-list').innerHTML = [...topics.values()].map((ts) => `<section class="type-topic"><h3>${ts[0].topic} <small>${ts[0].subject}</small></h3><div class="type-grid">${ts.map((t) => `<button type="button" data-type="${t.id}"${t === template ? ' aria-current="true"' : ''}>${t.archetype}</button>`).join('')}</div></section>`).join('');
  }
  function browse(open) {
    panel.hidden = !open;
    el('browse').setAttribute('aria-expanded', String(open));
    el('browse').textContent = open ? 'Close the list' : 'Choose a type';
    if (open) { list(); el('type-search').focus({ preventScroll: true }); }
  }
  function choose(id) {
    template = templates.find((t) => t.id === id) || templates[0];
    browse(false);
    generate(randomSeed());
  }
  // Moves through the types that the list shows, so a search or a subject narrows it.
  const step = (by) => { const found = matching(); const at = found.indexOf(template); if (found.length) choose(found[at < 0 ? 0 : (at + by + found.length) % found.length].id); };

  function render() {
    const items = instance.items.map((item) => `
      <li class="item">
        <p class="item-ask">${item.ask}</p>
        <ol class="choices">
          ${item.choices.map((c, j) => `
            <li class="choice${revealed && c.correct ? ' is-correct' : ''}">
              <span class="choice-letter">${LETTERS[j]}</span>
              <span class="choice-text">${withUnit(c.text, item.unit)}</span>
              ${revealed && c.correct ? '<span class="choice-mark">\u2713 Correct</span>' : ''}
            </li>`).join('')}
        </ol>
      </li>`).join('');

    el('type-now').innerHTML = `<span class="tag">${template.subject}</span> <strong>${template.archetype}</strong> <small>${template.topic}</small>`;
    body.innerHTML = `
      ${instance.stem ? `<p class="stem">${instance.stem}</p>` : ''}
      ${template.figure ? `<div class="sample-figure paper">${template.figure(instance.vars)}</div>` : ''}
      <ol class="items${instance.items.length === 1 ? ' items-single' : ''}">${items}</ol>
      ${revealed ? `<div class="solution"><h3>${isConcept(template) ? 'Why' : 'Solution'}</h3><ol>${instance.solution.map((s) => `<li>${s}</li>`).join('')}</ol></div>` : ''}
      <div class="live-actions">
        <button type="button" class="btn btn-primary" data-role="new">${isConcept(template) ? 'New question' : 'New values'}</button>
        <button type="button" class="btn" data-role="reveal" aria-pressed="${revealed}">${revealed ? 'Hide answers' : 'Show answers'}</button>
      </div>
      <div data-role="calculator"></div>`;

    if (!isConcept(template)) offerCalculator(body.querySelector('[data-role="calculator"]'), template, instance.vars);
    body.querySelector('[data-role="new"]').addEventListener('click', () => generate(randomSeed()));
    body.querySelector('[data-role="reveal"]').addEventListener('click', () => { revealed = !revealed; render(); });
  }

  function generate(newSeed) {
    instance = buildInstance(template, createRng(newSeed));
    revealed = false;
    render();
  }

  el('browse').addEventListener('click', () => browse(panel.hidden));
  el('type-prev').addEventListener('click', () => step(-1));
  el('type-next').addEventListener('click', () => step(1));
  el('type-any').addEventListener('click', () => { const found = matching(); if (found.length) choose(found[Math.floor(Math.random() * found.length)].id); });
  el('type-search').addEventListener('input', list);
  el('type-list').addEventListener('click', (e) => { const b = e.target.closest('[data-type]'); if (b) { choose(b.dataset.type); el('browse').focus({ preventScroll: true }); root.scrollIntoView?.({ block: 'start' }); } });
  for (const b of root.querySelectorAll('[data-type-subject]')) b.addEventListener('click', () => { subject = b.dataset.typeSubject; list(); });

  generate(seed);
  return { choose, getInstance: () => instance, getTemplate: () => template };
}
