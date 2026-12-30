// PSAD-RC-TWOSTEELS-001 — beam with a limited depth: moment without compression steel, compression steel, tension steel.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoSteels } from '../../../js/models/twoSteels.js';
import { figTwoSteels } from '../../../js/figures/slabsAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-TWOSTEELS-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Beam with a limited depth: moment without compression steel, compression steel, tension steel',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 250, max: 400, step: 25, unit: 'mm' },
    d: { min: 420, max: 620, step: 10, unit: 'mm' },
    dp: { min: 60, max: 70, step: 5, unit: 'mm' },
    Mu: { min: 350, max: 1300, step: 10, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'compression steel is needed, in a sensible amount', test: (v) => { let r; try { r = twoSteels(v); } catch { return false; } return v.Mu >= 1.12 * r.M1 && v.Mu <= 1.6 * r.M1; } },
    { rule: 'the top bars yield', test: (v) => { let r; try { r = twoSteels(v); } catch { return false; } return 600 * (r.c - v.dp) / r.c >= 420; } },
  ],

  stem: 'The depth of a concrete beam is limited by a door below it. The beam is {b} mm wide with an effective depth of {d} mm and must carry a factored moment of {Mu} kN·m. Bars in the compression zone may be placed {dp} mm below the top. f′<sub>c</sub> = 28 MPa, f<sub>y</sub> = 415 MPa, β<sub>1</sub> = 0.85. The center of the tension bars, which may lie in two layers, shall have a tensile strain of exactly 0.005. Use φ = 0.90. Neglect the concrete that the top bars displace.',

  figure: figTwoSteels,
  model: twoSteels,
  live: null,

  items: [
    {
      ask: 'Determine the design moment of the beam at this strain, without compression steel.',
      pick: 'M1', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.M1 / 0.9 },
        { name: 'columnPhi', value: (v, r) => (r.M1 * 0.65) / 0.9 },
        { name: 'neutralAxisAsBlock', value: (v, r) => (0.9 * 0.85 * 28 * v.b * r.c * (v.d - r.c / 2)) / 1e6 },
        { name: 'wholeBlockArm', value: (v, r) => (0.9 * r.C * (v.d - r.a)) / 1000 },
        { name: 'fullDepthArm', value: (v, r) => (0.9 * r.C * v.d) / 1000 },
        { name: 'balanced', value: (v, r) => (0.9 * 0.85 * 28 * v.b * 0.85 * 0.6 * v.d * (v.d - (0.85 * 0.6 * v.d) / 2)) / 1e6 },
        { name: 'fullStrength', value: (v, r) => r.M1 / 0.85 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M1) >= 0.03 * r.M1,
    },
    {
      ask: 'Determine the area of compression steel needed.',
      pick: 'Ap', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => ((v.Mu - r.M1) * 1e6) / (415 * (v.d - v.dp)) },
        { name: 'nominalTaken', value: (v, r) => ((v.Mu - r.M1 / 0.9) * 1e6) / (415 * (v.d - v.dp)) },
        { name: 'fullDepthArm', value: (v, r) => (1e6 * r.M2) / (415 * v.d) },
        { name: 'blockArm', value: (v, r) => (1e6 * r.M2) / (415 * (v.d - r.a / 2)) },
        { name: 'phiTwice', value: (v, r) => r.Ap / 0.9 },
        { name: 'wholeMoment', value: (v, r) => (1e6 * v.Mu) / (0.9 * 415 * (v.d - v.dp)) / 2 },
        { name: 'concreteStress', value: (v, r) => (1e6 * r.M2) / ((415 - 0.85 * 28) * (v.d - v.dp)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Ap) >= 0.03 * r.Ap,
    },
    {
      ask: 'Determine the total area of tension steel.',
      pick: 'A', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'concretePartOnly', value: (v, r) => r.A1 },
        { name: 'compressionAdded', value: (v, r) => r.A + r.Ap },
        { name: 'steelTakenOff', value: (v, r) => r.A1 - r.Ap },
        { name: 'neutralAxisAsBlock', value: (v, r) => (0.85 * 28 * v.b * r.c) / 415 + r.Ap },
        { name: 'singly', value: (v, r) => (1e6 * v.Mu) / (0.9 * 415 * (v.d - r.a / 2)) },
        { name: 'phiOnConcrete', value: (v, r) => 0.9 * r.A1 + r.Ap },
        { name: 'balanced', value: (v, r) => (0.85 * 28 * v.b * 0.85 * 0.6 * v.d) / 415 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
  ],

  solution: (v, r) => [
    `Strains 0.003 at the top and 0.005 at the bars give c = (3/8)d = ${g(r.c)} mm and a = 0.85c = ${g(r.a)} mm. C = 0.85(28)(${v.b})(${g(r.a)})/1000 = ${g(r.C)} kN. φM = 0.90(${g(r.C)})(${v.d} − ${g(r.a / 2)})/1000 = ${say(r.M1)} kN·m.`,
    `The rest must come from a pair of steel forces: M<sub>2</sub> = (${v.Mu} − ${g(r.M1)})/0.90 = ${g(r.M2)} kN·m. Strain in the top bars: 0.003(${g(r.c)} − ${v.dp})/${g(r.c)} = ${g((0.003 * (r.c - v.dp)) / r.c)}, more than 415/200 000 = 0.002075, so they yield. A<sub>s</sub>′ = ${g(r.M2)}(10⁶)/[415(${v.d} − ${v.dp})] = ${say(r.Ap)} mm².`,
    `Tension steel balances the concrete and the top bars: ${g(1000 * r.C)}/415 + ${g(r.Ap)} = ${g(r.A1)} + ${g(r.Ap)} = ${say(r.A)} mm². The top bars need closed ties so that they cannot buckle.`,
  ],

  refs: ['NSCP 2015 Section 422.2: flexural strength; Section 421.2: strength reduction factor'],

  // Hand-solved: 300 x 560, 60 mm, 700 kN m: 539.97; 856.92; 3928.0.
  reference_instance: { vars: { b: 300, d: 560, dp: 60, Mu: 700 }, answers: ['540', '857', '3930'] },

  status: 'verified',
  bank_version: null,
};
