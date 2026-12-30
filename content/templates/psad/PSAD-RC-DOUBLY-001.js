// PSAD-RC-DOUBLY-001 — beam with compression steel that does not yield: neutral axis, steel stress, design moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { rcDoubly } from '../../../js/models/rcDoubly.js';
import { figDoublyBeam } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-DOUBLY-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Beam with compression steel that does not yield: neutral axis, steel stress, design moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 250, max: 400, step: 25, unit: 'mm' },
    d: { min: 420, max: 620, step: 20, unit: 'mm' },
    dp: { min: 60, max: 70, step: 5, unit: 'mm' },
    As: { min: 1800, max: 4200, step: 50, unit: 'mm²' },
    Ap: { min: 600, max: 1500, step: 50, unit: 'mm²' },
    fc: { min: 21, max: 35, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the compression steel is stressed to 150 to 400 MPa', test: (v) => { let r; try { r = rcDoubly(v); } catch { return false; } return r.fs >= 150 && r.fs <= 400; } },
    { rule: 'tension-controlled, with c not over 0.36d', test: (v) => { let r; try { r = rcDoubly(v); } catch { return false; } return r.c <= 0.36 * v.d; } },
    { rule: 'compression steel is 25 to 50% of the tension steel', test: (v) => v.Ap >= 0.25 * v.As && v.Ap <= 0.5 * v.As },
  ],

  stem: 'A rectangular concrete beam is {b} mm wide with an effective depth of {d} mm. It has {As} mm² of tension steel, and {Ap} mm² of compression steel at {dp} mm below the top. The concrete strength is {fc} MPa, the steel has f<sub>y</sub> = 420 MPa, and E<sub>s</sub> = 200 GPa. Follow NSCP 2015, and neglect the concrete displaced by the compression steel.',

  figure: figDoublyBeam,
  model: rcDoubly,
  live: null,

  items: [
    {
      ask: 'Determine the depth of the neutral axis at nominal strength.',
      pick: 'c', unit: 'mm', sig: 3,
      distractors: [
        { name: 'assumedSteelYields', value: (v, r) => (0.42 * (v.As - v.Ap) * 1000) / (0.85 * v.fc * v.b * r.beta) },
        { name: 'leftOutCompressionSteel', value: (v, r) => (420 * v.As) / (0.85 * v.fc * v.b * r.beta) },
        { name: 'gaveStressBlock', value: (v, r) => r.a },
        { name: 'usedBalanced', value: (v, r) => (600 * v.d) / 1020 },
        { name: 'gaveLimit', value: (v, r) => 0.375 * v.d },
      ],
    },
    {
      ask: 'Determine the stress in the compression steel at nominal strength.',
      pick: 'fs', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'assumedSteelYields', value: (v, r) => 420 },
        { name: 'usedStressBlock', value: (v, r) => (600 * (r.a - v.dp)) / r.a },
        { name: 'usedDepthRatio', value: (v, r) => (600 * v.dp) / r.c },
        { name: 'usedServiceFraction', value: (v, r) => 280 },
      ],
    },
    {
      ask: 'Determine the design moment strength of the beam.',
      pick: 'design', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutResistanceFactor', value: (v, r) => r.design / 0.9 },
        { name: 'leftOutSteelForce', value: (v, r) => (0.9 * r.Cc * (v.d - r.a / 2)) / 1000 },
        { name: 'usedTiedColumnFactor', value: (v, r) => (r.design * 0.65) / 0.9 },
        { name: 'usedNeutralAxis', value: (v, r) => (0.9 * (r.Cc * (v.d - r.c / 2) + r.Cs * (v.d - v.dp))) / 1000 },
        { name: 'usedSteelCoupleOnly', value: (v, r) => (0.9 * r.Cs * (v.d - v.dp)) / 1000 },
      ],
    },
  ],

  solution: (v, r) => [
    `Strain in the compression steel: 0.003(c − ${v.dp})/c, so f′<sub>s</sub> = 600(c − ${v.dp})/c if it does not yield.`,
    `Balance of forces with β₁ = ${g(r.beta)}: 0.85(${v.fc})(${v.b})(${g(r.beta)}c) + ${v.Ap}(600)(c − ${v.dp})/c = ${v.As}(420).`,
    `The positive root is c = ${say(r.c)} mm.`,
    `f′<sub>s</sub> = 600(${g(r.c)} − ${v.dp})/${g(r.c)} = ${say(r.fs)} MPa. It is below 420 MPa, as assumed.`,
    `a = ${g(r.a)} mm. Concrete force: ${g(r.Cc)} kN. Steel force: ${g(r.Cs)} kN. The tension steel strain is 0.003(${v.d} − c)/c = ${g((0.003 * (v.d - r.c)) / r.c)}, over 0.005, so φ = 0.90.`,
    `Design moment: 0.90[${g(r.Cc)}(${v.d} − ${g(r.a / 2)}) + ${g(r.Cs)}(${v.d} − ${v.dp})]/1000 = ${say(r.design)} kN·m. The moment changes little if this steel is taken as yielding, but its stress must still be checked.`,
  ],

  refs: ['NSCP 2015 Section 422.2 — design assumptions for flexure', 'NSCP 2015 Section 421.2 — strength reduction factors'],

  // Hand-solved: 6069c² − 639000c − 39000000 = 0, c = 148.51; 600(83.51)/148.51 = 337.4; 0.9[901.3(386.9) + 337.4(385)]/1000 = 430.7.
  reference_instance: { vars: { b: 300, d: 450, dp: 65, As: 2950, Ap: 1000, fc: 28 }, answers: ['149', '337', '431'] },

  status: 'verified',
  bank_version: null,
};
