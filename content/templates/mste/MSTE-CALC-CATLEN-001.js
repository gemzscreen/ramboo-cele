// MSTE-CALC-CATLEN-001 — arc length: length of a cable in the shape of a catenary.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { catenaryLength } from '../../../js/models/catenaryLength.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-CATLEN-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Arc length: length of a cable in the shape of a catenary',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 40, max: 120, step: 5, unit: 'm' },
    c: { min: 30, max: 100, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the cable is 2.5 to 25% longer than the span', test: (v) => { let r; try { r = catenaryLength(v); } catch { return false; } return r.S >= 1.025 * v.L && r.S <= 1.25 * v.L; } },
  ],

  stem: 'A cable hangs freely between two points at the same level that are {L} m apart. With its lowest point on the y-axis, it has the shape y = {c} cosh(x/{c}), where x and y are in meters.',

  figure: null,
  model: catenaryLength,
  live: null,

  items: [
    {
      ask: 'Determine the length of the cable.',
      pick: 'S', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveSpan', value: (v, r) => v.L },
        { name: 'usedWholeSpan', value: (v, r) => v.c * Math.sinh(v.L / v.c) },
        { name: 'gaveHeightAtSupport', value: (v, r) => v.c * Math.cosh(v.L / 2 / v.c) },
        { name: 'usedCosh', value: (v, r) => 2 * v.c * Math.cosh(v.L / 2 / v.c) },
        { name: 'addedSag', value: (v, r) => v.L + 2 * r.sag },
        { name: 'usedStraightLines', value: (v, r) => 2 * Math.hypot(v.L / 2, r.sag) },
        { name: 'gaveHalf', value: (v, r) => r.S / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `y′ = sinh(x/${v.c}). The length is S = ∫ √(1 + y′²) dx = ∫ cosh(x/${v.c}) dx, because 1 + sinh² = cosh².`,
    `From −${v.L / 2} m to ${v.L / 2} m: S = 2(${v.c}) sinh(${v.L / 2}/${v.c}).`,
    `S = ${2 * v.c}(${g(r.S / 2 / v.c)}) = ${say(r.S)} m. The sag is ${g(r.sag)} m.`,
  ],

  refs: ['Integral calculus: length of an arc; hyperbolic functions'],

  // Hand-solved: 100 sinh 0.6 = 100(0.63665) = 63.7.
  reference_instance: { vars: { L: 60, c: 50 }, answers: ['63.7'] },

  status: 'verified',
  bank_version: null,
};
