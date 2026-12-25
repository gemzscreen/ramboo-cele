// MSTE-PHYS-SIGNSWING-001 — sign that swings below its hinges: time of one full swing.
// Single item. Original scenario and wording (ROADMAP §3).
import { hangingSign } from '../../../js/models/hangingSign.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-SIGNSWING-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.rotation',
  archetype: 'Sign that swings below its hinges: time of one full swing',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    c: { min: 0.1, max: 1, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'bars shorter than half the sign', test: (v) => v.c <= 0.5 * v.h },
  ],

  stem: 'A flat sign of even thickness is {h} m high. Two light, stiff bars hold it below a hinge. The top edge of the sign is {c} m below the axis of the hinge, and the bars cannot turn relative to the sign. The wind sets it swinging a little, out of its own plane.',

  figure: null,
  model: hangingSign,
  live: null,

  items: [
    {
      ask: 'How long does one full swing, there and back, take?',
      pick: 'T', unit: 's', sig: 3,
      distractors: [
        { name: 'massAtCenter', value: (v, r) => 2 * Math.PI * Math.sqrt(r.d / 9.81) },
        { name: 'massAtBottom', value: (v, r) => 2 * Math.PI * Math.sqrt((v.c + v.h) / 9.81) },
        { name: 'oneWay', value: (v, r) => r.T / 2 },
        { name: 'barsLeftOut', value: (v, r) => 2 * Math.PI * Math.sqrt((2 * v.h) / (3 * 9.81)) },
        { name: 'noShift', value: (v, r) => 2 * Math.PI * Math.sqrt((v.h * v.h) / 12 / (9.81 * r.d)) },
        { name: 'edgeShifted', value: (v, r) => 2 * Math.PI * Math.sqrt(((v.h * v.h) / 3 + r.d * r.d) / (9.81 * r.d)) },
        { name: 'twice', value: (v, r) => 2 * r.T },
        { name: 'edgeAndBars', value: (v, r) => 2 * Math.PI * Math.sqrt(((v.h * v.h) / 3 + v.c * v.c) / (9.81 * r.d)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `The center of the sign is d = ${v.c} + ${v.h}/2 = ${g(r.d)} m below the hinge.`,
    `About the hinge, for each kilogram: I/m = h²/12 + d² = ${v.h}²/12 + ${g(r.d)}² = ${g(r.I)} m².`,
    `For small swings T = 2π√(I/(mgd)) = 2π√(${g(r.I)}/[9.81(${g(r.d)})]) = ${say(r.T)} s. The mass of the sign cancels.`,
  ],

  refs: ['Physics: physical pendulum, parallel-axis theorem'],

  // Hand-solved: d = 1; I = 0.12 + 1 = 1.12; 2 pi root(1.12/9.81) = 6.283185(0.337887) = 2.12301.
  reference_instance: { vars: { h: 1.2, c: 0.4 }, answers: ['2.12'] },

  status: 'verified',
  bank_version: null,
};
