// A problem type with a slider for every value: the figure, the answers and the
// solution follow, all from the solver that keys the exam items.
import { fillStem } from '../engine/generator.js';
import { moveValue } from '../engine/calculator.js';
import { formatAnswer, withUnit } from '../engine/format.js';
import { labelsOf } from '../../content/labels.js';

let count = 0; // keeps the ids of two calculators on one page apart

const UNITS = { deg: '°', yr: 'years', '%/yr': '% a year' };
const shown = (value, unit) => {
  const u = UNITS[unit] || unit || '';
  const text = value.toLocaleString('en-US', { maximumFractionDigits: 6 }).replace('-', '−');
  if (u.startsWith('₱')) return `₱${text}${u.slice(1)}`;
  return `${text}${u.startsWith('°') || u.startsWith('%') || !u ? '' : ' '}${u}`;
};

export function mountCalculator(root, template, start) {
  const id = `calc-${++count}`;
  const labels = labelsOf(template);
  const names = Object.keys(template.vars);
  let vars = { ...start };
  let active = null;

  root.innerHTML = `
    <div class="calculator">
      <p class="stem" data-role="stem"></p>
      ${template.figure ? '<div class="sample-figure paper" data-role="calc-figure"></div>' : ''}
      <div class="live-controls">${names.map((name, i) => {
        const v = template.vars[name];
        return `<div class="control">
          <label for="${id}-${i}">${labels[name]}</label>
          <input id="${id}-${i}" type="range" data-var="${name}" min="${v.min}" max="${v.max}" step="${v.step}">
          <output for="${id}-${i}" data-out="${name}"></output>
        </div>`; }).join('')}
        <p class="practice-info calculator-note" role="status" data-role="note"></p>
      </div>
      <dl class="calculator-answers">${template.items.map((item, i) => `<div><dt>${item.ask}</dt><dd data-answer="${i}"></dd></div>`).join('')}</dl>
      <details class="solution-fold"><summary>Solution with these values</summary><div class="solution"><ol data-role="steps"></ol></div></details>
      <div class="live-actions"><button type="button" class="btn" data-role="restore">Back to the first values</button></div>
    </div>`;
  const el = (role) => root.querySelector(`[data-role="${role}"]`);

  function render() {
    const result = template.model(vars);
    el('stem').innerHTML = fillStem(template.stem.replace(new RegExp(`\\{${active}(?::\\w+)?\\}`, 'g'), '<mark>$&</mark>'), vars);
    if (template.figure) el('calc-figure').innerHTML = template.figure(vars);
    for (const name of names) {
      const input = root.querySelector(`[data-var="${name}"]`);
      input.value = String(vars[name]);
      input.setAttribute('aria-valuetext', shown(vars[name], template.vars[name].unit));
      root.querySelector(`[data-out="${name}"]`).textContent = shown(vars[name], template.vars[name].unit);
    }
    template.items.forEach((item, i) => { root.querySelector(`[data-answer="${i}"]`).innerHTML = withUnit(formatAnswer(result[item.pick], item), item.unit); });
    el('steps').innerHTML = template.solution(vars, result).map((s) => `<li>${s}</li>`).join('');
  }

  for (const input of root.querySelectorAll('[data-var]')) {
    input.addEventListener('input', () => {
      active = input.dataset.var;
      const moved = moveValue(template, vars, active, Number(input.value));
      vars = moved.vars;
      el('note').textContent = moved.stopped ? `${labels[active]} stops here, because this problem does not cover that value together with the others. Change another value to go further.` : '';
      render();
    });
  }
  el('restore').addEventListener('click', () => { vars = { ...start }; active = null; el('note').textContent = ''; render(); });
  render();
  return { getVars: () => ({ ...vars }) };
}

// A button that turns into the calculator when pressed.
export function offerCalculator(root, template, vars) {
  root.innerHTML = '<div class="live-actions"><button type="button" class="btn" data-role="try-values">Try your own values</button></div>';
  root.querySelector('button').addEventListener('click', () => {
    mountCalculator(root, template, vars);
    root.querySelector('input').focus();
  });
}
