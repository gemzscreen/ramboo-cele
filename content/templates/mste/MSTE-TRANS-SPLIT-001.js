// MSTE-TRANS-SPLIT-001 — signal with three phases: green time of the busiest phase.
// Single item. Original scenario and wording (ROADMAP §3).
import { greenSplit } from '../../../js/models/greenSplit.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-SPLIT-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.intersections-signals',
  archetype: 'Signal with three phases: green time of the busiest phase',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 70, max: 130, step: 5, unit: 's' },
    l: { min: 3, max: 5, step: 0.5, unit: 's' },
    y1: { min: 0.24, max: 0.38, step: 0.01, unit: '' },
    y2: { min: 0.12, max: 0.23, step: 0.01, unit: '' },
    y3: { min: 0.06, max: 0.18, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the signal can carry the traffic', test: (v) => { let r; try { r = greenSplit(v); } catch { return false; } return r.X >= 0.6 && r.X <= 0.95; } },
  ],

  stem: 'A traffic signal has three phases and a cycle of {C} s. Each phase loses {l} s at its start and end together. The critical ratios of arriving flow to saturation flow are {y1}, {y2} and {y3}. The effective green time is shared among the phases in proportion to these ratios.',

  figure: null,
  model: greenSplit,
  live: null,

  items: [
    {
      ask: 'Determine the effective green time of the first phase.',
      pick: 'g', unit: 's', sig: 3,
      distractors: [
        { name: 'leftOutLoss', value: (v, r) => (v.C * v.y1) / r.Y },
        { name: 'lossOnce', value: (v, r) => ((v.C - v.l) * v.y1) / r.Y },
        { name: 'ofTheCycle', value: (v, r) => v.C * v.y1 },
        { name: 'evenShare', value: (v, r) => r.G / 3 },
        { name: 'ofTheGreen', value: (v, r) => r.G * v.y1 },
        { name: 'restOfGreen', value: (v, r) => r.G - r.g },
        { name: 'withLoss', value: (v, r) => r.g + v.l },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.g) >= 0.03 * r.g,
    },
  ],

  solution: (v, r) => [
    `Lost time: 3(${v.l}) = ${g(3 * v.l)} s. All the effective green: ${v.C} − ${g(3 * v.l)} = ${g(r.G)} s.`,
    `Y = ${v.y1} + ${v.y2} + ${v.y3} = ${g(r.Y)}. Share of the first phase: ${v.y1}/${g(r.Y)}.`,
    `g = ${g(r.G)}(${v.y1})/${g(r.Y)} = ${say(r.g)} s. All three phases are then equally full, at ${Number((100 * r.X).toPrecision(3))}% of their capacity.`,
  ],

  refs: ['Transportation: signal timing, green splits'],

  // Hand-solved: 78(0.30/0.65).
  reference_instance: { vars: { C: 90, l: 4, y1: 0.3, y2: 0.2, y3: 0.15 }, answers: ['36.0'] },

  status: 'verified',
  bank_version: null,
};
