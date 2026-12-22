// MSTE-CM-EVM-001 — estimate at completion by earned value.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { costAtCompletion } from '../../../js/models/costAtCompletion.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CM-EVM-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Earned value: estimated cost at completion from the cost performance so far',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 20, max: 120, step: 5, unit: 'million pesos' },
    w: { min: 20, max: 70, step: 5, unit: '%' },
    AC: { min: 5, max: 100, step: 1, unit: 'million pesos' },
  },
  constraints: [
    { rule: 'cost overrun of 6% to 30% so far', test: (v) => { const c = costAtCompletion(v).cpi; return c >= 0.77 && c <= 0.94; } },
  ],

  stem: 'A bridge project has a total budget of {B} million pesos. A review shows that {w}% of the work, measured by budgeted cost, is complete, and that {AC} million pesos have been spent on it. The rest of the work is expected to overrun its budget in the same proportion as the work done so far.',

  figure: null,
  model: costAtCompletion,
  live: null,

  items: [
    {
      ask: 'Determine the estimated total cost of the project at completion.',
      pick: 'eac', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'addedOverrunSoFar', value: (v, r) => v.B + r.over },
        { name: 'multipliedByIndex', value: (v, r) => v.B * r.cpi },
        { name: 'gaveCostOfTheRestOnly', value: (v, r) => r.eac - v.AC },
        { name: 'gaveTheBudget', value: (v, r) => v.B },
        { name: 'dividedByWorkRemaining', value: (v, r) => v.AC / (1 - v.w / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `Earned value, the budgeted cost of the work done: ${v.w}% of ${v.B} = ${g(r.EV)} million pesos.`,
    `Cost performance index: EV/AC = ${g(r.EV)}/${v.AC} = ${g(r.cpi)}. Each peso spent has earned less than one peso of planned work.`,
    `At the same rate the whole project will cost ${v.B}/${g(r.cpi)} = ${f(r.eac)} million pesos.`,
  ],

  refs: ['Earned value management: CPI = EV/AC, EAC = BAC/CPI'],

  // Hand-solved: EV = 0.4(50) = 20; CPI = 20/22 = 0.90909; 50/0.90909 = 55.0.
  reference_instance: { vars: { B: 50, w: 40, AC: 22 }, answers: ['55.0'] },

  status: 'verified',
  bank_version: null,
};
