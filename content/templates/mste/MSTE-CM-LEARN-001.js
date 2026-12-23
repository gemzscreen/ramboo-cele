// MSTE-CM-LEARN-001 — learning curve: time for a later unit of repeated work.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { learningCurve } from '../../../js/models/learningCurve.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-LEARN-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Learning curve: time for a later unit of repeated work',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T1: { min: 60, max: 400, step: 10, unit: 'h' },
    r: { min: 80, max: 95, step: 1, unit: '%' },
    n: { min: 5, max: 24, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the unit is not a power of two', test: (v) => ![8, 16].includes(v.n) },
  ],

  stem: 'A crew builds identical row houses one after another. The roof framing of the first house takes {T1} hours. The crew has an {r}% learning curve: each time the house number doubles, the time for one roof falls to {r}% of what it was.',

  figure: null,
  model: learningCurve,
  live: null,

  items: [
    {
      ask: 'How long should the roof of house number {n} take?',
      pick: 'T', unit: 'hours', sig: 3,
      distractors: [
        { name: 'usedOneDoubling', value: (v, r) => (v.T1 * v.r) / 100 },
        { name: 'reducedForEachUnit', value: (v, r) => v.T1 * (v.r / 100) ** (v.n - 1) },
        { name: 'usedStraightDrop', value: (v, r) => v.T1 * (1 - (1 - v.r / 100) * Math.log2(v.n)) },
        { name: 'usedNaturalLog', value: (v, r) => v.T1 * (v.r / 100) ** Math.log(v.n) },
        { name: 'usedCommonLog', value: (v, r) => v.T1 * (v.r / 100) ** Math.log10(v.n) },
        { name: 'gaveMeanWithFirst', value: (v, r) => (v.T1 + r.T) / 2 },
      ],
      valid: (x, v) => x > 0.1 * v.T1,
    },
  ],

  solution: (v, r) => [
    `Number of doublings from house 1 to house ${v.n}: log<sub>2</sub> ${v.n} = ${g(Math.log2(v.n))}.`,
    `Time: ${v.T1}(${v.r / 100})<sup>${g(Math.log2(v.n))}</sup> = ${say(r.T)} hours.`,
    `The same rule as a power: T = T<sub>1</sub>n<sup>b</sup>, with b = log ${v.r / 100}/log 2 = ${g(r.b)}.`,
  ],

  refs: ['Construction management: learning curve of repeated work'],

  // Hand-solved: log₂ 10 = 3.3219; 120(0.8)^3.3219 = 120(0.47651) = 57.2.
  reference_instance: { vars: { T1: 120, r: 80, n: 10 }, answers: ['57.2'] },

  status: 'verified',
  bank_version: null,
};
