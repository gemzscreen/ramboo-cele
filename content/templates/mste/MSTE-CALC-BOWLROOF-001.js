// MSTE-CALC-BOWLROOF-001 — roof in the shape of a paraboloid: curved area to be painted.
// Single item. Original scenario and wording (ROADMAP §3).
import { bowlRoof } from '../../../js/models/bowlRoof.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-BOWLROOF-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Roof in the shape of a paraboloid: curved area to be painted',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 4, max: 14, step: 0.5, unit: 'm' },
    h: { min: 1.5, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'a moderate rise', test: (v) => v.h >= 0.25 * v.a && v.h <= 0.7 * v.a },
  ],

  stem: 'The roof of a chapel is a paraboloid: the curve y = h(x/a)² turned about its vertical axis, upside down. The radius at the rim is a = {a} m, and the rise is h = {h} m.',

  figure: null,
  model: bowlRoof,
  live: null,

  items: [
    {
      ask: 'Determine the curved area of the roof.',
      pick: 'S', unit: 'm²', sig: 3,
      distractors: [
        { name: 'flat', value: (v, r) => Math.PI * v.a ** 2 },
        { name: 'cone', value: (v, r) => r.cone },
        { name: 'hemisphere', value: (v, r) => 2 * Math.PI * v.a ** 2 },
        { name: 'sphereCap', value: (v, r) => Math.PI * (v.a ** 2 + v.h ** 2) },
        { name: 'noLowerLimit', value: (v, r) => ((Math.PI * v.a) / (6 * v.h ** 2)) * (v.a ** 2 + 4 * v.h ** 2) ** 1.5 },
        { name: 'cylinder', value: (v, r) => 2 * Math.PI * v.a * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.02 * r.S,
    },
  ],

  solution: (v, r) => [
    `S = ∫2πx√(1 + y′²) dx from 0 to a, with y′ = 2hx/a².`,
    `Put u = 1 + 4h²x²/a⁴. Then S = [πa/(6h²)][(a² + 4h²)<sup>3/2</sup> − a³].`,
    `S = [π(${v.a})/(6 × ${v.h}²)][(${g(v.a ** 2 + 4 * v.h ** 2)})<sup>3/2</sup> − ${v.a}³] = ${say(r.S)} m². The floor below has ${g(Math.PI * v.a ** 2)} m².`,
  ],

  refs: ['Calculus: area of a surface of revolution'],

  // Hand-solved: 49 pi x (1.5)^2 = 346.36.
  reference_instance: { vars: { a: 9, h: 6 }, answers: ['346'] },

  status: 'verified',
  bank_version: null,
};
