// MSTE-HWY-SLABSTIFF-001 — concrete pavement on the ground: radius of relative stiffness.
// Single item. Original scenario and wording (ROADMAP §3).
import { slabStiffness } from '../../../js/models/slabStiffness.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-SLABSTIFF-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-design',
  archetype: 'Concrete pavement on the ground: radius of relative stiffness',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 180, max: 320, step: 10, unit: 'mm' },
    E: { min: 24, max: 32, step: 1, unit: 'GPa' },
    k: { min: 25, max: 100, step: 5, unit: 'MPa/m' },
  },
  constraints: [
  ],

  stem: 'A concrete pavement is {h} mm thick. The concrete has E = {E} GPa and a Poisson ratio of 0.15. The ground below has a modulus of subgrade reaction of {k} MPa/m. The radius of relative stiffness ℓ = [Eh³/(12(1 − μ²)k)]<sup>1/4</sup> tells how far the slab spreads the load of a wheel.',

  figure: null,
  model: slabStiffness,
  live: null,

  items: [
    {
      ask: 'Determine ℓ.',
      pick: 'l', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutTwelve', value: (v, r) => r.l * 12 ** 0.25 },
        { name: 'hSquared', value: (v, r) => ((1000000 * v.E * v.h ** 2) / (12 * 0.9775 * v.k)) ** 0.25 },
        { name: 'stripInertia', value: (v, r) => ((1e6 * v.E * v.h ** 3) / (3 * 0.9775 * v.k)) ** 0.25 },
        { name: 'kNotConverted', value: (v, r) => (r.D / v.k) ** 0.25 },
        { name: 'thirtySix', value: (v, r) => ((1e6 * v.E * v.h ** 3) / (36 * 0.9775 * v.k)) ** 0.25 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.l) >= 0.03 * r.l,
    },
  ],

  solution: (v, r) => [
    `Use newtons and millimeters: E = ${1000 * v.E} MPa and k = ${v.k}/1000 = ${v.k / 1000} N/mm³.`,
    `Eh³/[12(1 − μ²)] = ${1000 * v.E}(${v.h})³/[12(1 − 0.15²)] = ${g(r.D / 1e9)} × 10⁹ N·mm.`,
    `ℓ = [${g(r.D / 1e9)} × 10⁹/${v.k / 1000}]<sup>1/4</sup> = ${say(r.l)} mm. Because of the fourth root, ground that is twice as stiff shortens ℓ by only 16%.`,
  ],

  refs: ['Highway engineering: rigid pavements, Westergaard'],

  // Hand-solved: 28 000(1.5625 x 10^7)/11.73 = 3.72975 x 10^10; /0.05 = 7.4595 x 10^11: 929.34.
  reference_instance: { vars: { h: 250, E: 28, k: 50 }, answers: ['929'] },

  status: 'verified',
  bank_version: null,
};
