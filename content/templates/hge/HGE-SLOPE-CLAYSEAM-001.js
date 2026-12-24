// HGE-SLOPE-CLAYSEAM-001 — embankment on a thin clay seam: push of the fill, safety of the side slope, flatter slope.
// Situation. Original scenario and wording (ROADMAP §3).
import { claySeam } from '../../../js/models/claySeam.js';
import { figClaySeam } from '../../../js/figures/ditchesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SLOPE-CLAYSEAM-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.finite-slopes',
  archetype: 'Embankment on a thin clay seam: push of the fill, safety of the side slope, flatter slope',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 4, max: 9, step: 0.5, unit: 'm' },
    n: { min: 1.5, max: 2.5, step: 0.25, unit: '' },
    g: { min: 17, max: 20, step: 0.5, unit: 'kN/m³' },
    q: { min: 28, max: 36, step: 1, unit: '°' },
    c: { min: 8, max: 25, step: 1, unit: 'kPa' },
    F: { min: 1.3, max: 1.5, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'the sand face itself can stand', test: (v) => v.n * Math.tan((v.q * Math.PI) / 180) >= 1.05 },
    { rule: 'the safety is 0.9 to 1.25', test: (v) => { let r; try { r = claySeam(v); } catch { return false; } return r.FS >= 0.9 && r.FS <= 1.25 && r.nn <= 4.5; } },
  ],

  stem: 'A sand embankment is planned with a height of {H} m, and its side will slope 1 m down for every {n} m outward. The sand weighs {g} kN/m³ and has a friction angle of {q}°. A thin, level clay seam with an undrained strength of {c} kPa lies directly below the fill. The part of the fill under the slope can slide outward on the seam. It is pushed by the active pressure of the sand on the vertical plane through the edge of the crest. Take this push as horizontal (Rankine), and neglect any load on the crest.',

  figure: figClaySeam,
  model: claySeam,
  live: null,

  items: [
    {
      ask: 'Determine the push on this plane for 1 m of the embankment.',
      pick: 'Pa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Pa },
        { name: 'kTwice', value: (v, r) => r.Ka * r.Pa },
        { name: 'thirdInstead', value: (v, r) => (2 * r.Pa) / 3 },
        { name: 'atRest', value: (v, r) => ((1 - Math.sin((v.q * Math.PI) / 180)) * v.g * v.H ** 2) / 2 },
        { name: 'leftOutK', value: (v, r) => (v.g * v.H ** 2) / 2 },
        { name: 'passive', value: (v, r) => (v.g * v.H ** 2) / (2 * r.Ka) },
        { name: 'rootOfK', value: (v, r) => (Math.sqrt(r.Ka) * v.g * v.H ** 2) / 2 },
        { name: 'tangent', value: (v, r) => (Math.tan((v.q * Math.PI) / 180) * v.g * v.H ** 2) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pa) >= 0.03 * r.Pa,
    },
    {
      ask: 'Determine the factor of safety of this part against sliding on the seam.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'halfLength', value: (v, r) => r.FS / 2 },
        { name: 'slopeLength', value: (v, r) => (v.c * v.H * Math.sqrt(1 + v.n ** 2)) / r.Pa },
        { name: 'oneHeight', value: (v, r) => (v.c * v.H) / r.Pa },
        { name: 'inverted', value: (v, r) => 1 / r.FS },
        { name: 'atRest', value: (v, r) => (r.FS * r.Ka) / (1 - Math.sin((v.q * Math.PI) / 180)) },
        { name: 'doubled', value: (v, r) => 2 * r.FS },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.FS) >= 0.03 * r.FS,
    },
    {
      ask: 'How far outward must the side go for each meter down, so that this safety is {F}?',
      pick: 'nn', unit: 'm', sig: 3,
      distractors: [
        { name: 'keptSlope', value: (v, r) => v.n * v.F },
        { name: 'inverted', value: (v, r) => (v.n * r.FS) / v.F },
        { name: 'safetyOne', value: (v, r) => r.Pa / (v.c * v.H) },
        { name: 'atRest', value: (v, r) => (r.nn * (1 - Math.sin((v.q * Math.PI) / 180))) / r.Ka },
        { name: 'squared', value: (v, r) => v.n * (v.F / r.FS) ** 2 },
        { name: 'added', value: (v, r) => v.n + v.F - r.FS },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.nn) >= 0.03 * r.nn,
    },
  ],

  solution: (v, r) => [
    `K<sub>a</sub> = tan²(45° − ${v.q}°/2) = ${g(r.Ka)}. P<sub>a</sub> = ½K<sub>a</sub>γH² = ½(${g(r.Ka)})(${v.g})(${v.H})² = ${say(r.Pa)} kN.`,
    `The seam holds the part under the slope along ${v.n}(${v.H}) = ${g(v.n * v.H)} m. The undrained strength does not depend on the weight above: R = ${v.c}(${g(v.n * v.H)}) = ${g(r.R)} kN. The safety is ${g(r.R)}/${g(r.Pa)} = ${say(r.FS)}.`,
    `The needed length is ${v.F}(${g(r.Pa)})/${v.c} = ${g((v.F * r.Pa) / v.c)} m, which is ${g((v.F * r.Pa) / v.c)}/${v.H} = ${say(r.nn)} m for each meter of height. A circular slip through the fill would not show this weak layer, so seams must be looked for in the borings.`,
  ],

  refs: ['Geotechnical engineering: translational failure along a weak layer'],

  // Hand-solved: 108; 10(12)/108 = 1.111; 1.5(108)/60 = 2.7.
  reference_instance: { vars: { H: 6, n: 2, g: 18, q: 30, c: 10, F: 1.5 }, answers: ['108', '1.11', '2.70'] },

  status: 'verified',
  bank_version: null,
};
