// MSTE-DE-AIRDRAG-001 — fall with air drag proportional to the square of the speed: speed after a time.
// Single item. Original scenario and wording (ROADMAP §3).
import { quadraticDrag } from '../../../js/models/quadraticDrag.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-AIRDRAG-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'Fall with air drag proportional to the square of the speed: speed after a time',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    vt: { min: 10, max: 50, step: 1, unit: 'm/s' },
    t: { min: 1, max: 5, step: 0.25, unit: 's' },
  },
  constraints: [
    { rule: 'the drag matters, but the object still gains speed', test: (v) => { let r; try { r = quadraticDrag(v); } catch { return false; } return r.q >= 0.55 && r.q <= 1.6; } },
  ],

  stem: 'A full bag of waste falls from a high building. The drag of the air is proportional to the square of the speed, so dv/dt = g[1 − (v/v<sub>t</sub>)²]. Its largest possible speed is v<sub>t</sub> = {vt} m/s. It starts from rest. Use g = 9.81 m/s².',

  figure: null,
  model: quadraticDrag,
  live: null,

  items: [
    {
      ask: 'How fast does it fall after {t} s?',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'freeFall', value: (v, r) => 9.81 * v.t },
        { name: 'largest', value: (v, r) => v.vt },
        { name: 'linearDrag', value: (v, r) => v.vt * (1 - Math.exp(-r.q)) },
        { name: 'halfTime', value: (v, r) => v.vt * Math.tanh(r.q / 2) },
        { name: 'sine', value: (v, r) => v.vt * Math.sin(Math.min(1.5, r.q)) },
        { name: 'doubleTime', value: (v, r) => v.vt * Math.tanh(2 * r.q) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
  ],

  solution: (v, r) => [
    `Separate the variables: dv/[1 − (v/v<sub>t</sub>)²] = g dt.`,
    `The integral of the left side is v<sub>t</sub> tanh<sup>−1</sup>(v/v<sub>t</sub>), and v = 0 at t = 0. So v = v<sub>t</sub> tanh(gt/v<sub>t</sub>).`,
    `gt/v<sub>t</sub> = 9.81(${v.t})/${v.vt} = ${g(r.q)}. v = ${v.vt} tanh(${g(r.q)}) = ${say(r.v)} m/s. Without air it would be ${g(9.81 * v.t)} m/s.`,
  ],

  refs: ['Differential equations: motion with drag'],

  // Hand-solved: 9.81(2)/25 = 0.7848; 25 tanh 0.7848 = 16.389.
  reference_instance: { vars: { vt: 25, t: 2 }, answers: ['16.4'] },

  status: 'verified',
  bank_version: null,
};
