// PSAD-RC-COEFF-001 — continuous beam by the moment coefficients of NSCP: positive moment, negative moment, shear.
// Situation. Original scenario and wording (ROADMAP §3).
import { coefficientBeam } from '../../../js/models/coefficientBeam.js';
import { figCoefficientBeam } from '../../../js/figures/framesAndPipes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-COEFF-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Continuous beam by the moment coefficients of NSCP: positive moment, negative moment, shear',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 14, max: 34, step: 1, unit: 'kN/m' },
    L: { min: 8, max: 24, step: 1, unit: 'kN/m' },
    s: { min: 4, max: 8, step: 0.2, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A reinforced concrete beam has the same section over four equal spans and is cast together with its columns. Each clear span is {s} m. The beam carries a dead load of {D} kN/m, its own weight included, and a live load of {L} kN/m. Use U = 1.2D + 1.6L and the approximate moments and shears of NSCP 2015 for continuous beams.',

  figure: figCoefficientBeam,
  model: coefficientBeam,
  live: null,

  items: [
    {
      ask: 'Determine the factored positive moment in an end span.',
      pick: 'Mp', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedInnerSpan', value: (v, r) => (r.w * v.s * v.s) / 16 },
        { name: 'usedLooseEnd', value: (v, r) => (r.w * v.s * v.s) / 11 },
        { name: 'usedSimpleBeam', value: (v, r) => (r.w * v.s * v.s) / 8 },
        { name: 'leftOutFactors', value: (v, r) => ((v.D + v.L) * v.s * v.s) / 14 },
        { name: 'gaveNegative', value: (v, r) => r.Mn },
        { name: 'usedTwentyFourth', value: (v, r) => (r.w * v.s * v.s) / 24 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mp) >= 0.05 * Math.abs(r.Mp),
    },
    {
      ask: 'Determine the factored negative moment at the outer face of the first inner column.',
      pick: 'Mn', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedInnerSupport', value: (v, r) => (r.w * v.s * v.s) / 11 },
        { name: 'usedOuterColumn', value: (v, r) => (r.w * v.s * v.s) / 16 },
        { name: 'usedSimpleBeam', value: (v, r) => (r.w * v.s * v.s) / 8 },
        { name: 'usedFixedBeam', value: (v, r) => (r.w * v.s * v.s) / 12 },
        { name: 'leftOutFactors', value: (v, r) => ((v.D + v.L) * v.s * v.s) / 10 },
        { name: 'usedTwoSpans', value: (v, r) => (r.w * v.s * v.s) / 9 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mn) >= 0.05 * r.Mn,
    },
    {
      ask: 'Determine the factored shear at that face.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutIncrease', value: (v, r) => (r.w * v.s) / 2 },
        { name: 'leftOutHalf', value: (v, r) => 1.15 * r.w * v.s },
        { name: 'leftOutFactors', value: (v, r) => (1.15 * (v.D + v.L) * v.s) / 2 },
        { name: 'used125', value: (v, r) => (1.25 * r.w * v.s) / 2 },
        { name: 'subtractedIncrease', value: (v, r) => (0.85 * r.w * v.s) / 2 },
        { name: 'used140', value: (v, r) => (1.4 * r.w * v.s) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.05 * Math.abs(r.V),
    },
  ],

  solution: (v, r) => [
    `Factored load: w<sub>u</sub> = 1.2(${v.D}) + 1.6(${v.L}) = ${g(r.w)} kN/m. The end of the beam is cast with its column, so the end span takes w<sub>u</sub>ℓ<sub>n</sub>²/14 = ${g(r.w)}(${v.s})²/14 = ${say(r.Mp)} kN·m.`,
    `At the outer face of the first inner support, with more than two spans: w<sub>u</sub>ℓ<sub>n</sub>²/10 = ${say(r.Mn)} kN·m.`,
    `At the same face: 1.15w<sub>u</sub>ℓ<sub>n</sub>/2 = 1.15(${g(r.w)})(${v.s})/2 = ${say(r.V)} kN. The method needs a constant section, nearly equal spans, uniform loads and a live load of at most three times the dead load.`,
  ],

  refs: ['NSCP 2015 Section 406.5: simplified method for continuous beams'],

  // Hand-solved: 123.4; 172.8; 165.6.
  reference_instance: { vars: { D: 20, L: 15, s: 6 }, answers: ['123', '173', '166'] },

  status: 'verified',
  bank_version: null,
};
