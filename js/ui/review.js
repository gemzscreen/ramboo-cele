// Draft review screen: one draft template at a time, with its key, solution,
// hand-check and wrong choices in the open, and an Approve / Needs fix choice.
import { buildInstance } from '../engine/generator.js';
import { referenceCheck } from '../engine/review.js';
import { withUnit } from '../engine/format.js';
import { createRng, randomSeed } from '../engine/rng.js';
import { SUBJECTS } from '../engine/exam.js';

const LETTERS = ['A', 'B', 'C', 'D'];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// 'forgotPiOverFour' -> 'forgot pi over four'
const words = (name) => name.replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/([0-9])([A-Z])/g, '$1 $2').toLowerCase();
const range = (name, s) => `${esc(name)}: ${s.min} to ${s.max}${s.unit ? ` ${esc(s.unit)}` : ''}, step ${s.step}`;

export function mountReview(root, { store, win }) {
  const { drafts } = store;
  let subject = 'ALL';
  let current = drafts.find((t) => !store.get(t.id).decision) || drafts[0];
  let instance = null; // null: show the hand-solved values
  let message = '';
  let manual = false; // clipboard refused: show the text to copy by hand

  const pool = () => drafts.filter((t) => subject === 'ALL' || t.subject === subject);
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const on = (role, fn) => $(role)?.addEventListener('click', fn);
  const exportText = () => JSON.stringify(store.exportData(win.Date.now()), null, 2);
  const mark = (id) => (({ approve: '✓ ', fix: '✗ ' }[store.get(id).decision]) || (store.get(id).stale ? '↻ ' : '○ ')) + (store.get(id).newFigure ? '(new figure) ' : '');

  function open(template, focus = true) {
    current = template; instance = null; message = ''; manual = false;
    render();
    if (focus) { $('heading').focus({ preventScroll: true }); root.scrollIntoView?.({ block: 'start' }); }
  }

  // The next draft in this subject without a decision, wrapping round.
  function nextOpen() {
    const list = pool();
    const at = list.indexOf(current);
    return [...list.slice(at + 1), ...list.slice(0, at)].find((t) => !store.get(t.id).decision);
  }

  function render() {
    if (!drafts.length) { root.innerHTML = '<p class="practice-info progress-empty">No drafts to review. Every problem type in the bank is verified.</p>'; return; }
    const c = store.counts();
    const list = pool();
    const at = list.indexOf(current);
    const { decision, note, stale, newFigure } = store.get(current.id);
    const ref = referenceCheck(current);
    const shown = instance || ref.instance;

    const items = shown.items.map((item) => `
      <li class="item">
        <p class="item-ask">${item.ask}</p>
        <ol class="choices">${item.choices.map((ch, j) => `
          <li class="choice${ch.correct ? ' is-correct' : ''}">
            <span class="choice-letter">${LETTERS[j]}</span>
            <span class="choice-text">${withUnit(ch.text, item.unit)}</span>
            ${ch.correct ? '<span class="choice-mark">✓ Correct</span>' : `<span class="review-why">${esc(words(ch.mistake))}</span>`}
          </li>`).join('')}</ol>
      </li>`).join('');

    root.innerHTML = `
      <div class="review-top">
        <p class="review-count" role="status"><strong>${c.total - c.left} of ${c.total} reviewed</strong> · ${c.approve} approved · ${c.fix} need a fix</p>
        <progress max="${c.total}" value="${c.total - c.left}" aria-label="Drafts reviewed"></progress>
        <fieldset class="segmented">
          <legend>Subject</legend>
          ${['ALL', ...SUBJECTS].map((s) => {
            const n = drafts.filter((t) => (s === 'ALL' || t.subject === s) && !store.get(t.id).decision).length;
            return `<label><input type="radio" name="review-subject" value="${s}"${s === subject ? ' checked' : ''}><span>${s === 'ALL' ? 'All' : s}<small>${n} left</small></span></label>`;
          }).join('')}
        </fieldset>
        <label class="review-pick" for="review-draft">Problem</label>
        <select id="review-draft">${list.map((t) => `<option value="${t.id}"${t === current ? ' selected' : ''}>${mark(t.id)}${t.subject} · ${esc(t.archetype)}</option>`).join('')}</select>
      </div>

      <h2 class="review-heading" data-role="heading" tabindex="-1">${esc(current.archetype)}</h2>
      <p class="review-meta">${at + 1} of ${list.length} · ${current.id} · ${esc(current.topic)} · topic seen in ${esc(current.board_frequency)}</p>
      ${stale ? '<p class="review-meta review-stale">This problem has changed since you decided on it. Please look again.</p>' : ''}
      ${newFigure ? '<p class="review-meta review-stale">The figure is new since you decided. Your decision is kept; tap it again once you have checked the figure.</p>' : ''}
      <p class="stem">${shown.stem}</p>
      ${current.figure ? `<div class="sample-figure paper">${current.figure(shown.vars)}</div>` : ''}
      <ol class="items${shown.items.length === 1 ? ' items-single' : ''}">${items}</ol>
      <div class="solution"><h3>Solution</h3><ol>${shown.solution.map((s) => `<li>${s}</li>`).join('')}</ol></div>
      <table class="topic-table" data-role="hand-check">
        <caption>Hand-check</caption>
        <thead><tr><th scope="col">Item</th><th scope="col">By hand</th><th scope="col">By the app</th></tr></thead>
        <tbody>${ref.rows.map((r, i) => `<tr><th scope="row">${i + 1}</th><td>${withUnit(esc(r.hand), r.unit)}</td><td>${r.agrees ? '✓' : '✗'} ${withUnit(r.computed, r.unit)}</td></tr>`).join('')}</tbody>
      </table>
      <p class="review-meta" data-role="which">${instance ? 'The problem above is on random values; the hand-check is on the hand-solved ones.' : 'The problem above is on the hand-solved values.'}</p>
      <details class="solution-fold">
        <summary>Value ranges and references</summary>
        <div class="review-details">
          <ul>${Object.entries(current.vars).map(([n, s]) => `<li>${range(n, s)}</li>`).join('')}</ul>
          ${current.constraints.length ? `<p>Limits:</p><ul>${current.constraints.map((k) => `<li>${esc(k.rule)}</li>`).join('')}</ul>` : ''}
          <p>References:</p><ul>${current.refs.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
        </div>
      </details>
      <div class="live-actions">
        <button type="button" class="btn" data-role="new">Try new values</button>
        ${instance ? '<button type="button" class="btn" data-role="reference">Hand-solved values</button>' : ''}
      </div>

      <div class="review-decide">
        <label for="review-note">Note (what to fix, or anything to remember)</label>
        <textarea id="review-note" rows="2">${esc(note)}</textarea>
        <div class="review-buttons">
          <button type="button" class="btn${decision === 'approve' ? ' is-approved' : ''}" data-role="approve" aria-pressed="${decision === 'approve'}">✓ Approve</button>
          <button type="button" class="btn${decision === 'fix' ? ' is-fix' : ''}" data-role="fix" aria-pressed="${decision === 'fix'}">✗ Needs fix</button>
        </div>
        <div class="review-buttons">
          <button type="button" class="btn" data-role="prev"${at === 0 ? ' disabled' : ''}>Previous</button>
          <button type="button" class="btn" data-role="next"${at === list.length - 1 ? ' disabled' : ''}>Next</button>
        </div>
      </div>

      <div class="review-send">
        <h3>Send your decisions</h3>
        <p>Copy them and paste into the chat with Claude, or save the file and attach it. You can send part of the list now and the rest later.</p>
        <div class="review-buttons">
          <button type="button" class="btn btn-primary" data-role="copy">Copy decisions</button>
          <button type="button" class="btn" data-role="save">Save as file</button>
        </div>
        <p data-role="message" role="status">${esc(message)}</p>
        ${manual ? `<label for="review-text">Decisions</label><textarea id="review-text" rows="6" readonly>${esc(exportText())}</textarea>` : ''}
        ${store.persistent ? '' : '<p class="review-stale">This browser is not allowing the page to save, so send your decisions before you close it.</p>'}
      </div>`;

    for (const input of root.querySelectorAll('input[name="review-subject"]')) {
      input.addEventListener('change', () => {
        subject = input.value;
        if (!pool().includes(current)) current = pool().find((t) => !store.get(t.id).decision) || pool()[0] || drafts[0];
        if (!pool().length) subject = 'ALL';
        open(current, false);
        root.querySelector('input[name="review-subject"]:checked').focus();
      });
    }
    root.querySelector('#review-draft').addEventListener('change', (e) => open(drafts.find((t) => t.id === e.target.value)));
    // Saved as it is typed, without redrawing, so the keyboard stays up.
    root.querySelector('#review-note').addEventListener('input', (e) => store.setNote(current.id, e.target.value));
    on('new', () => { instance = buildInstance(current, createRng(randomSeed())); render(); $('new').focus(); });
    on('reference', () => { instance = null; render(); $('new').focus(); });
    on('approve', () => {
      store.decide(current.id, 'approve');
      const next = nextOpen();
      if (next) open(next); else { render(); $('approve').focus(); }
    });
    // Stays on the problem so the reason can be typed.
    on('fix', () => { store.decide(current.id, 'fix'); render(); root.querySelector('#review-note').focus(); });
    on('prev', () => open(list[at - 1]));
    on('next', () => open(list[at + 1]));
    on('copy', async () => {
      try { await win.navigator.clipboard.writeText(exportText()); message = 'Copied. Paste it into the chat with Claude.'; manual = false; } catch { message = 'This browser did not allow copying. Select the text below and copy it.'; manual = true; }
      render(); $('copy').focus();
    });
    on('save', () => {
      const name = `ramboo-review-${new Date(win.Date.now()).toISOString().slice(0, 10)}.json`;
      try {
        const url = win.URL.createObjectURL(new win.Blob([exportText()], { type: 'application/json' }));
        const a = root.ownerDocument.createElement('a');
        a.href = url; a.download = name; a.click();
        win.setTimeout(() => win.URL.revokeObjectURL(url), 1000);
        message = `Saved as ${name}.`;
      } catch { message = 'This browser could not save the file. Use Copy decisions instead.'; }
      render(); $('save').focus();
    });
  }

  render();
  return { exportText, getCurrent: () => current };
}
