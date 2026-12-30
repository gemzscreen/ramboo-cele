// PSAD-RC-TRAPBEAM-001 — beam with a trapezoidal section: depth of the stress block, tensile strain, design moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { trapBeam } from '../../../js/models/trapBeam.js';
import { figTrapBeam } from '../../../js/figures/slabsAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-TRAPBEAM-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Beam with a trapezoidal section: depth of the stress block, tensile strain, design moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    t: { min: 150, max: 250, step: 10, unit: 'mm' },
    b: { min: 300, max: 450, step: 10, unit: 'mm' },
    h: { min: 450, max: 650, step: 10, unit: 'mm' },
    d: { min: 380, max: 590, step: 10, unit: 'mm' },
    A: { min: 900, max: 2400, step: 50, unit: 'mm²' },
  },
  constraints: [
    { rule: 'bars near the bottom', test: (v) => v.h - v.d >= 60 && v.h - v.d <= 80 },
    { rule: 'the steel yields well', test: (v) => { let r; try { r = trapBeam(v); } catch { return false; } return r.e >= 5.6 && r.a >= 60; } },
    { rule: 'more than the least steel', test: (v) => v.A >= 0.0036 * v.b * v.d },
  ],

  stem: 'A precast floor beam has a trapezoidal section. It is {t} mm wide at the top, {b} mm wide at the bottom and {h} mm deep. The beam is simply supported, so its narrow top is in compression. {A} mm² of steel lie {d} mm below the top. f′<sub>c</sub> = 28 MPa, f<sub>y</sub> = 415 MPa, β<sub>1</sub> = 0.85. Neglect any bars at the top.',

  figure: figTrapBeam,
  model: trapBeam,
  live: null,

  items: [
    {
      ask: 'Determine the depth of the rectangular stress block.',
      pick: 'a', unit: 'mm', sig: 3,
      distractors: [
        { name: 'topWidth', value: (v, r) => r.Q / v.t },
        { name: 'bottomWidth', value: (v, r) => r.Q / v.b },
        { name: 'meanWidth', value: (v, r) => (2 * r.Q) / (v.t + v.b) },
        { name: 'neutralAxis', value: (v, r) => r.c },
        { name: 'noConcreteFactor', value: (v, r) => (Math.sqrt(v.t * v.t + (2 * r.k * v.A * 415) / 28) - v.t) / r.k },
        { name: 'halfWidening', value: (v, r) => (Math.sqrt(v.t * v.t + r.k * r.Q) - v.t) / (r.k / 2) },
        { name: 'beta', value: (v, r) => 0.85 * r.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'Determine the net tensile strain of the steel, in thousandths.',
      pick: 'e', unit: '‰', sig: 3,
      distractors: [
        { name: 'blockForAxis', value: (v, r) => (3 * (v.d - r.a)) / r.a },
        { name: 'steelElastic', value: (v, r) => (415 / 200000) * 1000 },
        { name: 'fullDepth', value: (v, r) => (3 * (v.h - r.c)) / r.c },
        { name: 'fromTheAxis', value: (v, r) => (3 * v.d) / r.c },
        { name: 'meanWidth', value: (v, r) => (3 * (v.d - (2 * r.Q) / (v.t + v.b) / 0.85)) / ((2 * r.Q) / (v.t + v.b) / 0.85) },
        { name: 'topWidth', value: (v, r) => (3 * (v.d - r.Q / v.t / 0.85)) / (r.Q / v.t / 0.85) },
        { name: 'fourThousandths', value: (v, r) => (4 * (v.d - r.c)) / r.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'Determine the design moment strength.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.M / 0.9 },
        { name: 'columnPhi', value: (v, r) => (r.M * 0.65) / 0.9 },
        { name: 'wholeBlockArm', value: (v, r) => (0.9 * v.A * 415 * (v.d - r.a)) / 1e6 },
        { name: 'fullDepthArm', value: (v, r) => (0.9 * v.A * 415 * v.d) / 1e6 },
        { name: 'fullDepth', value: (v, r) => (0.9 * v.A * 415 * (v.h - r.z)) / 1e6 },
        { name: 'neutralArm', value: (v, r) => (0.9 * v.A * 415 * (v.d - r.c / 2)) / 1e6 },
        { name: 'shearPhi', value: (v, r) => (r.M * 0.75) / 0.9 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.02 * r.M,
    },
  ],

  solution: (v, r) => [
    `The section widens by k = (${v.b} − ${v.t})/${v.h} = ${g(r.k)} mm for each millimeter down. The block must balance the steel: 0.85(28)(${v.t}a + ${g(r.k)}a²/2) = ${v.A}(415). So ${v.t}a + ${g(r.k / 2)}a² = ${g(r.Q)}, and a = ${say(r.a)} mm.`,
    `c = ${g(r.a)}/0.85 = ${g(r.c)} mm. ε<sub>t</sub> = 0.003(${v.d} − ${g(r.c)})/${g(r.c)} = ${g(r.e / 1000)}, or ${say(r.e)}‰. This is more than 0.005, so the section is tension-controlled and φ = 0.90. The steel yields, as assumed.`,
    `The block is ${v.t} mm wide at the top and ${g(r.w)} mm wide at its lower edge. Its center lies ${g(r.z)} mm below the top. φM<sub>n</sub> = 0.90(${v.A})(415)(${v.d} − ${g(r.z)})/10⁶ = ${say(r.M)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 422.2: design assumptions for flexure'],

  // Hand-solved: 200 and 400 mm, 500, 430, 1500 mm2: 117.07; c = 137.73: 6.3663; z = 61.1: 206.7.
  reference_instance: { vars: { t: 200, b: 400, h: 500, d: 430, A: 1500 }, answers: ['117', '6.37', '207'] },

  status: 'verified',
  bank_version: null,
};
