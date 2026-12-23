// MSTE-NM-LAGRANGE-001 — lagrange interpolation with readings at uneven steps.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { unevenInterp } from '../../../js/models/unevenInterp.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-LAGRANGE-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.interpolation',
  archetype: 'Lagrange interpolation with readings at uneven steps',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    y1: { min: 36, max: 50, step: 0.5, unit: 'm' },
    y2: { min: 30, max: 46, step: 0.5, unit: 'm' },
    y3: { min: 12, max: 34, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the head falls, and faster at the larger flows', test: (v) => v.y1 - v.y2 >= 1 && (v.y2 - v.y3) / 20 >= 1.3 * (v.y1 - v.y2) / 10 },
    { rule: 'the curve never rises after the first reading', test: (v) => (v.y2 - v.y3) / 20 <= 4 * (v.y1 - v.y2) / 10 },
    { rule: 'the curve is at least 3% above the straight line', test: (v) => { let r; try { r = unevenInterp(v); } catch { return false; } return r.y >= 1.03 * r.linear; } },
  ],

  stem: 'A pump was tested at three flows. Its head was {y1} m at 10 L/s, {y2} m at 20 L/s and {y3} m at 40 L/s. The head between these points is read from the second-degree polynomial that passes through all three.',

  figure: null,
  model: unevenInterp,
  live: null,

  items: [
    {
      ask: 'Determine the head of the pump at 30 L/s.',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedStraightLine', value: (v, r) => r.linear },
        { name: 'tookEvenSteps', value: (v, r) => -v.y1 / 8 + 0.75 * v.y2 + 0.375 * v.y3 },
        { name: 'extendedTheFirstStep', value: (v, r) => 2 * v.y2 - v.y1 },
        { name: 'droppedTheSign', value: (v, r) => v.y1 / 3 + v.y2 + v.y3 / 3 },
        { name: 'averagedAllThree', value: (v, r) => (v.y1 + v.y2 + v.y3) / 3 },
        { name: 'usedEndPoints', value: (v, r) => (v.y1 + 2 * v.y3) / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `The steps are uneven, so weight each reading with its Lagrange factor at 30.`,
    `For 10 L/s: (30 − 20)(30 − 40)/[(10 − 20)(10 − 40)] = −1/3.`,
    `For 20 L/s: (30 − 10)(30 − 40)/[(20 − 10)(20 − 40)] = 1. For 40 L/s: (30 − 10)(30 − 20)/[(40 − 10)(40 − 20)] = 1/3.`,
    `Head = −${v.y1}/3 + ${v.y2} + ${v.y3}/3 = ${say(r.y)} m.`,
  ],

  refs: ['Numerical methods: Lagrange interpolation'],

  // Hand-solved: −40/3 + 36 + 22/3 = 30.0.
  reference_instance: { vars: { y1: 40, y2: 36, y3: 22 }, answers: ['30.0'] },

  status: 'verified',
  bank_version: null,
};
