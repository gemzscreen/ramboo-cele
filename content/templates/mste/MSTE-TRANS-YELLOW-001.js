// MSTE-TRANS-YELLOW-001 — signal change: yellow time plus all-red time.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { yellowAllRed } from '../../../js/models/yellowAllRed.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-TRANS-YELLOW-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.intersections-signals',
  archetype: 'Signal change: yellow time plus all-red time',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 40, max: 70, step: 5, unit: 'km/h' },
    t: { min: 1, max: 1.5, step: 0.1, unit: 's' },
    a: { min: 2.8, max: 3.4, step: 0.1, unit: 'm/s²' },
    W: { min: 10, max: 24, step: 1, unit: 'm' },
    C: { min: 5, max: 7, step: 0.5, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'Cars reach a signal on a level road at {V} km/h. Drivers react in {t} s and brake at {a} m/s². The crossing is {W} m wide from the stop line to the far side, and a car is {C} m long. The yellow time should let a driver who is too close to stop reach the stop line without changing speed, and the all-red time should let that car, at the same speed, clear the crossing.',

  figure: null,
  model: yellowAllRed,
  live: null,

  items: [
    {
      ask: 'Determine the total of the yellow and all-red times.',
      pick: 'total', unit: 's', sig: 3,
      distractors: [
        { name: 'gaveYellow', value: (v, r) => r.yellow },
        { name: 'leftOutHalf', value: (v, r) => v.t + r.v / v.a + r.red },
        { name: 'leftOutReaction', value: (v, r) => r.total - v.t },
        { name: 'leftOutCarLength', value: (v, r) => r.yellow + v.W / r.v },
        { name: 'leftOutConversion', value: (v, r) => v.t + v.V / (2 * v.a) + (v.W + v.C) / v.V },
      ],
    },
  ],

  solution: (v, r) => [
    `Speed: ${v.V}/3.6 = ${g(r.v)} m/s.`,
    `Yellow: t + v/(2a) = ${v.t} + ${g(r.v)}/(2 × ${v.a}) = ${g(r.yellow)} s.`,
    `All-red: (${v.W} + ${v.C})/${g(r.v)} = ${g(r.red)} s.`,
    `Total: ${say(r.total)} s.`,
  ],

  refs: ['Signal change interval: y = t + v/(2a), all-red = (W + L)/v'],

  // Hand-solved: 1 + 16.667/6 + 18/16.667 = 4.858.
  reference_instance: { vars: { V: 60, t: 1, a: 3, W: 12, C: 6 }, answers: ['4.86'] },

  status: 'verified',
  bank_version: null,
};
