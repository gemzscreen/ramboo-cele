// PSAD-RC-TWOLAYERS-001 — beam with bars in two layers: effective depth, stress block, design moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoLayerBeam } from '../../../js/models/twoLayerBeam.js';
import { figTwoLayerBeam } from '../../../js/figures/trussesAndTires.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-TWOLAYERS-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Beam with bars in two layers: effective depth, stress block, design moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 300, max: 400, step: 25, unit: 'mm' },
    h: { min: 550, max: 700, step: 25, unit: 'mm' },
    n1: { min: 3, max: 4, step: 1, unit: 'bars' },
    n2: { min: 2, max: 2, step: 1, unit: 'bars' },
    D: { min: 20, max: 28, step: 4, unit: 'mm' },
    c1: { min: 60, max: 70, step: 5, unit: 'mm' },
    g: { min: 45, max: 55, step: 5, unit: 'mm' },
    fc: { min: 21, max: 28, step: 3.5, unit: 'MPa' },
    fy: { min: 420, max: 420, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the clear gap between the layers is 25 mm or more', test: (v) => v.g - v.D >= 25 },
    { rule: 'the steel strain is well above 0.005', test: (v) => { let r; try { r = twoLayerBeam(v); } catch { return false; } return r.et >= 0.0055; } },
  ],

  stem: 'A rectangular beam {b} mm wide and {h} mm high has tension bars of {D} mm in two layers: {n1} bars in the lower layer and {n2} bars in the upper one. The center of the lower layer is {c1} mm above the bottom of the beam, and the centers of the two layers are {g} mm apart. f′<sub>c</sub> = {fc} MPa and f<sub>y</sub> = {fy} MPa. All the bars yield, and φ = 0.90.',

  figure: figTwoLayerBeam,
  model: twoLayerBeam,
  live: null,

  items: [
    {
      ask: 'Determine the effective depth d to the center of all the bars.',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedLowerLayer', value: (v, r) => r.dt },
        { name: 'usedUpperLayer', value: (v, r) => r.dt - v.g },
        { name: 'gaveHeight', value: (v, r) => v.h },
        { name: 'subtractedBoth', value: (v, r) => v.h - 2 * v.c1 - v.g },
        { name: 'usedLayerGapTwice', value: (v, r) => r.d - v.g },
        { name: 'subtractedHalfOfCover', value: (v, r) => v.h - v.c1 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.02 * r.d,
    },
    {
      ask: 'Determine the depth of the stress block.',
      pick: 'a', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveNeutralAxis', value: (v, r) => r.c },
        { name: 'usedLowerLayerOnly', value: (v, r) => (r.a * v.n1) / (v.n1 + v.n2) },
        { name: 'leftOut085', value: (v, r) => 0.85 * r.a },
        { name: 'usedUpperLayerOnly', value: (v, r) => (r.a * v.n2) / (v.n1 + v.n2) },
        { name: 'dividedTwice', value: (v, r) => r.a / 0.85 / 0.85 },
        { name: 'usedPhi', value: (v, r) => 0.9 * r.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.05 * Math.abs(r.a),
    },
    {
      ask: 'Determine the design moment of the beam.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.M / 0.9 },
        { name: 'leftOutBlock', value: (v, r) => (0.9 * r.As * v.fy * r.d) / 1e6 },
        { name: 'subtractedWholeBlock', value: (v, r) => (0.9 * r.As * v.fy * (r.d - r.a)) / 1e6 },
        { name: 'usedLowerLayerOnly', value: (v, r) => (r.M * v.n1) / (v.n1 + v.n2) },
        { name: 'usedShearPhi', value: (v, r) => (0.75 * r.M) / 0.9 },
        { name: 'used065', value: (v, r) => (0.65 * r.M) / 0.9 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.05 * Math.abs(r.M),
    },
  ],

  solution: (v, r) => [
    `Center of the bars above the bottom: [${v.n1}(${v.c1}) + ${v.n2}(${v.c1 + v.g})]/${v.n1 + v.n2} = ${g(v.h - r.d)} mm. d = ${v.h} − ${g(v.h - r.d)} = ${say(r.d)} mm.`,
    `A<sub>s</sub> = ${v.n1 + v.n2}(π/4)(${v.D})² = ${g(r.As)} mm². a = ${g(r.As)}(${v.fy})/(0.85 × ${v.fc} × ${v.b}) = ${say(r.a)} mm.`,
    `β₁ = 0.85 for f′<sub>c</sub> up to 28 MPa, so c = ${g(r.a)}/0.85 = ${g(r.c)} mm. The lower bars strain by 0.003(${r.dt} − ${g(r.c)})/${g(r.c)} = ${g(r.et)}, more than 0.005, so φ = 0.90. φM<sub>n</sub> = 0.90(${g(r.As)})(${v.fy})(${g(r.d)} − ${g(r.a / 2)})/10⁶ = ${say(r.M)} kN·m.`,
  ],

  refs: ['NSCP 2015 Sections 421.2 and 422.2: strength reduction factor, flexural strength'],

  // Hand-solved: 515; 144; 411.
  reference_instance: { vars: { b: 300, h: 600, n1: 3, n2: 2, D: 25, c1: 65, g: 50, fc: 28, fy: 420 }, answers: ['515', '144', '411'] },

  status: 'verified',
  bank_version: null,
};
