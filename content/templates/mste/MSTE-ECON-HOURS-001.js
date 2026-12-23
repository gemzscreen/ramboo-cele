// MSTE-ECON-HOURS-001 — book value of a machine depreciated by the hours it works.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { outputDepreciation } from '../../../js/models/outputDepreciation.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');

export default {
  id: 'MSTE-ECON-HOURS-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.depreciation',
  archetype: 'Book value of a machine depreciated by the hours it works',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    C: { min: 1500, max: 6000, step: 100, unit: 'thousand pesos' },
    S: { min: 200, max: 900, step: 50, unit: 'thousand pesos' },
    H: { min: 10000, max: 20000, step: 1000, unit: 'hours' },
    h: { min: 2000, max: 8000, step: 250, unit: 'hours' },
  },
  constraints: [
    { rule: 'salvage is 8 to 20% of the cost', test: (v) => v.S >= 0.08 * v.C && v.S <= 0.2 * v.C },
    { rule: 'a fifth to 0.7 of the life is used', test: (v) => v.h >= 0.2 * v.H && v.h <= 0.7 * v.H },
  ],

  stem: 'A road grader cost ₱{C:pesos} and will sell for ₱{S:pesos} after {H:comma} hours of work. Its owner writes off the difference between the cost and this resale value in proportion to the hours worked. The hour meter, which started at zero, now shows {h:comma} hours.',

  figure: null,
  model: outputDepreciation,
  live: null,

  items: [
    {
      ask: 'Determine the book value of the grader now.',
      pick: 'BV', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'gaveAmountWrittenOff', value: (v, r) => r.D },
        { name: 'leftOutSalvage', value: (v, r) => v.C - (v.C * v.h) / v.H },
        { name: 'addedSalvage', value: (v, r) => r.BV + v.S },
        { name: 'subtractedSalvageAgain', value: (v, r) => r.BV - v.S },
        { name: 'usedRestOfLife', value: (v, r) => v.S + r.D },
      ],
    },
  ],

  solution: (v, r) => [
    `Written off for each hour: (${c(v.C)} − ${c(v.S)})/${c(v.H)} = ${g(r.perHour)} thousand pesos.`,
    `Written off so far: ${g(r.perHour)}(${c(v.h)}) = ${g(r.D)} thousand pesos.`,
    `Book value: ${c(v.C)} − ${g(r.D)} = ${say(r.BV)} thousand pesos.`,
  ],

  refs: ['Depreciation by service output'],

  // Hand-solved: 2000(5250)/16000 = 656.25; 2400 − 656.25 = 1743.75.
  reference_instance: { vars: { C: 2400, S: 400, H: 16000, h: 5250 }, answers: ['1740'] },

  status: 'verified',
  bank_version: null,
};
