// Lectures: one page per PRC topic with the idea, the formulas, code
// provisions, common mistakes and worked examples. The examples are the
// hand-checked reference problems of the bank, solved by the same solvers.
import { buildInstance } from '../engine/generator.js';
import { withUnit } from '../engine/format.js';
import { createRng } from '../engine/rng.js';
import { isConcept } from '../engine/concept.js';
import { whenProblems } from '../engine/problems.js';
import { offerCalculator } from './calculator.js';
import { SUBJECTS } from '../engine/exam.js';

// The small markup of the lecture files: _{x} subscript, ^{x} superscript. The prime of f′c is
// shown as ', since the app's font has no prime and a borrowed one leaves a gap.
export const markup = (text) => text.replace(/</g, '&lt;').replace(/′/g, "'").replace(/_\{([^}]*)\}/g, '<sub>$1</sub>').replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>');

const formulaRow = ([name, formula, note]) => `<div><dt>${markup(name)}</dt><dd><span class="formula">${markup(formula)}</span>${note ? `<small>${markup(note)}</small>` : ''}</dd></div>`;
const plain = (text) => text.replace(/[_^]\{([^}]*)\}/g, '$1').toLowerCase();

export function mountLectures(root, { lectures, templates, terms, onPractise }) {
  const nameOf = (id) => templates.find((t) => t.topic_id === id).topic;
  let subject = SUBJECTS[0];
  let open = null; // topic id, or null for the list

  const on = (selector, fn) => { for (const el of root.querySelectorAll(selector)) el.addEventListener('click', () => fn(el)); };
  const focusOn = (selector) => { const el = root.querySelector(selector); if (el) el.focus(); };
  const list = (items) => `<ul>${items.map((x) => `<li>${markup(x)}</li>`).join('')}</ul>`;

  function renderList() {
    root.innerHTML = `
      <div class="practice-setup">
        <fieldset class="segmented"><legend>Subject</legend>
          ${SUBJECTS.map((s) => `<label><input type="radio" name="lecture-subject" value="${s}"${s === subject ? ' checked' : ''}><span>${s}<small>${lectures.filter((l) => l.subject === s).length} topics</small></span></label>`).join('')}
        </fieldset>
        <ol class="lecture-list">${lectures.filter((l) => l.subject === subject).map((l) => `<li><button type="button" data-lecture="${l.topic_id}">${nameOf(l.topic_id)}</button></li>`).join('')}</ol>
      </div>
      <div class="live-actions"><button type="button" class="btn btn-primary" data-role="open-sheet">${subject} formula sheet</button></div>`;
    for (const input of root.querySelectorAll('input')) {
      input.addEventListener('change', () => { subject = input.value; renderList(); focusOn('input:checked'); });
    }
    on('[data-lecture]', (el) => show(el.dataset.lecture));
    on('[data-role="open-sheet"]', () => showSheet(subject));
  }

  // Every formula of a subject on one page, to search or print.
  function showSheet(name) {
    subject = name; open = null;
    const topics = lectures.filter((l) => l.subject === subject);
    root.innerHTML = `
      <div class="practice-bar"><button type="button" class="btn btn-quiet" data-role="back">All topics</button><button type="button" class="btn btn-quiet" data-role="print">Print</button></div>
      <div class="sheet lecture">
        <h2 tabindex="-1" data-role="sheet-title">${subject} formula sheet</h2>
        <label class="sheet-search">Find a formula <input type="search" data-role="sheet-search" autocomplete="off"></label>
        <p class="sheet-count" role="status" data-role="sheet-count"></p>
        <div class="sheet-topics">${topics.map((l) => `<section data-topic="${l.topic_id}"><h3>${nameOf(l.topic_id)}</h3><dl class="formula-list">${l.formulas.map(formulaRow).join('')}</dl></section>`).join('')}</div>
        <p class="sheet-note">Ramboo CELE App, a Darkwiz Lab project. Check code provisions against the NSCP before relying on them.</p>
      </div>`;
    const sections = topics.map((l, i) => ({ el: root.querySelectorAll('.sheet section')[i], rows: l.formulas.map((f) => plain([nameOf(l.topic_id), ...f].join(' '))) }));
    const input = root.querySelector('[data-role="sheet-search"]');
    const find = () => {
      const words = plain(input.value).split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const { el, rows } of sections) {
        let here = 0;
        el.querySelectorAll('dl > div').forEach((row, i) => { row.hidden = !words.every((w) => rows[i].includes(w)); if (!row.hidden) here++; });
        el.hidden = here === 0; shown += here;
      }
      root.querySelector('[data-role="sheet-count"]').textContent = shown ? `${shown} formula${shown === 1 ? '' : 's'}` : 'No formula has these words. Try a shorter one.';
    };
    input.addEventListener('input', find);
    find();
    on('[data-role="back"]', () => { renderList(); focusOn('[data-role="open-sheet"]'); });
    on('[data-role="print"]', () => root.ownerDocument.defaultView.print());
    const title = root.querySelector('[data-role="sheet-title"]');
    title.focus({ preventScroll: true });
    title.scrollIntoView?.({ block: 'center' });
  }

  function example(template) {
    const p = buildInstance(template, createRng(1), template.reference_instance.vars);
    return `<details class="solution-fold">
      <summary>${template.archetype}</summary>
      <p class="stem">${p.stem}</p>
      ${template.figure ? `<div class="sample-figure paper">${template.figure(p.vars)}</div>` : ''}
      <ol class="items${p.items.length === 1 ? ' items-single' : ''}">${p.items.map((i) => `<li class="item"><p class="item-ask">${i.ask}</p><p class="lecture-answer">Answer: ${withUnit(i.answerText, i.unit)}</p></li>`).join('')}</ol>
      <div class="solution"><h3>Solution</h3><ol>${p.solution.map((s) => `<li>${s}</li>`).join('')}</ol></div>
      <div data-calculator="${template.id}"></div>
    </details>`;
  }

  const show = (id) => whenProblems(() => showNow(id));
  function showNow(id) {
    const l = lectures.find((x) => x.topic_id === id);
    if (!l) return;
    open = id; subject = l.subject;
    const words = terms.filter((t) => t.topic_id === id);
    root.innerHTML = `
      <div class="practice-bar"><button type="button" class="btn btn-quiet" data-role="back">All topics</button><span class="practice-progress">${l.subject}</span></div>
      <article class="prose lecture">
        <h2 tabindex="-1" data-role="lecture-title">${nameOf(id)}</h2>
        ${l.idea.map((x) => `<p>${markup(x)}</p>`).join('')}
        <h3>Formulas</h3>
        <dl class="formula-list">${l.formulas.map(formulaRow).join('')}</dl>
        ${l.code.length ? `<h3>Rules to know</h3>${list(l.code)}` : ''}
        <h3>Watch out</h3>${list(l.watch)}
        <h3>Worked examples</h3>
      </article>
      <div class="solution-folds lecture-folds">
        ${templates.filter((t) => t.topic_id === id && !isConcept(t)).map(example).join('')}
        ${words.length ? `<details class="solution-fold" data-role="words"><summary>Terms in this topic (${words.length})</summary><div class="solution"><dl class="term-list">${words.map((t) => `<dt>${t.term}</dt><dd>${t.def}</dd>`).join('')}</dl></div></details>` : ''}
      </div>
      <div class="live-actions"><button type="button" class="btn btn-primary" data-role="practise">Practise this topic</button></div>`;
    for (const el of root.querySelectorAll('[data-calculator]')) {
      const t = templates.find((x) => x.id === el.dataset.calculator);
      offerCalculator(el, t, t.reference_instance.vars);
    }
    on('[data-role="back"]', () => { open = null; renderList(); focusOn(`[data-lecture="${id}"]`); });
    on('[data-role="practise"]', () => onPractise(l.subject, id));
    const title = root.querySelector('[data-role="lecture-title"]');
    title.focus({ preventScroll: true });
    title.scrollIntoView?.({ block: 'center' });
  }

  renderList();
  return { show, showSheet, get open() { return open; } };
}
