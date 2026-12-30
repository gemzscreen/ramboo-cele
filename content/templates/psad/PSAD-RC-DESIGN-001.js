// PSAD-RC-DESIGN-001 — steel for a given factored moment: minimum steel, steel needed, neutral axis.
// Situation. Original scenario and wording (ROADMAP §3).
import { steelForMoment } from '../../../js/models/steelForMoment.js';
import { figBeamToDesign } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-DESIGN-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'Steel for a given factored moment: minimum steel, steel needed, neutral axis',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 450, step: 25, unit: 'mm' },
    d: { min: 400, max: 700, step: 10, unit: 'mm' },
    Mu: { min: 120, max: 500, step: 10, unit: 'kN·m' },
    fc: { min: 21, max: 35, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the steel strain is at least 0.0055', test: (v) => { let r; try { r = steelForMoment(v); } catch { return false; } return r.strain >= 0.0055; } },
    { rule: 'the steel needed is at least 1.3 times the minimum', test: (v) => { let r; try { r = steelForMoment(v); } catch { return false; } return r.As >= 1.3 * r.least; } },
    { rule: 'the beam is 1.3 to 2.2 times as deep as it is wide', test: (v) => v.d >= 1.3 * v.b && v.d <= 2.2 * v.b },
  ],

  stem: 'A rectangular concrete beam {b} mm wide has an effective depth of {d} mm to one layer of tension bars. It must carry a factored positive moment of {Mu} kN·m, including the effect of its own weight. The concrete has f\'<sub>c</sub> = {fc} MPa and the bars have f<sub>y</sub> = 415 MPa. There is no compression steel. Take the section as tension-controlled, with a strength reduction factor of 0.90.',

  figure: figBeamToDesign,
  model: steelForMoment,
  live: null,

  items: [
    {
      ask: 'Determine the least area of tension steel that the code allows for this beam.',
      pick: 'least', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedSmallerRule', value: (v, r) => (Math.min(0.25 * Math.sqrt(v.fc), 1.4) * v.b * v.d) / 415 },
        { name: 'usedSlabRatio', value: (v, r) => 0.0018 * v.b * v.d },
        { name: 'usedOnePercent', value: (v, r) => 0.01 * v.b * v.d },
        { name: 'usedHalfRoot', value: (v, r) => (0.5 * Math.sqrt(v.fc) * v.b * v.d) / 415 },
      ],
    },
    {
      ask: 'Determine the area of tension steel needed for the moment.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'leftOutFactor', value: (v, r) => 0.9 * r.As },
        { name: 'usedWholeDepthAsArm', value: (v, r) => (v.Mu * 1e6) / (0.9 * 415 * v.d) },
        { name: 'usedOldArm', value: (v, r) => (v.Mu * 1e6) / (0.9 * 415 * 0.8 * v.d) },
        { name: 'addedMinimum', value: (v, r) => r.As + r.least },
        { name: 'usedHalfYield', value: (v, r) => (v.Mu * 1e6) / (0.5 * 415 * 0.9 * v.d) },
      ],
    },
    {
      ask: 'With exactly that area of steel, determine the depth of the neutral axis.',
      pick: 'c', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveStressBlock', value: (v, r) => r.a },
        { name: 'multipliedByBeta', value: (v, r) => r.a * r.beta },
        { name: 'leftOut085', value: (v, r) => 0.85 * r.c },
        { name: 'usedElasticThird', value: (v, r) => v.d / 3 },
        { name: 'usedBalanced', value: (v, r) => (600 * v.d) / 1015 },
      ],
    },
  ],

  solution: (v, r) => [
    `Minimum steel is the larger of 0.25√f'<sub>c</sub>/f<sub>y</sub> and 1.4/f<sub>y</sub>, times bd. Here 0.25√${v.fc} = ${g(0.25 * Math.sqrt(v.fc))}, so ${0.25 * Math.sqrt(v.fc) > 1.4 ? 'the first' : 'the second'} governs: ${g(Math.max(0.25 * Math.sqrt(v.fc), 1.4))}(${v.b})(${v.d})/415 = ${say(r.least)} mm².`,
    `R<sub>n</sub> = M<sub>u</sub>/(0.90bd²) = ${v.Mu}(10⁶)/[0.90(${v.b})(${v.d})²] = ${g(r.Rn)} MPa.`,
    `ρ = (0.85f'<sub>c</sub>/f<sub>y</sub>)[1 − √(1 − 2R<sub>n</sub>/(0.85f'<sub>c</sub>))] = ${g(r.rho)}, so A<sub>s</sub> = ${g(r.rho)}(${v.b})(${v.d}) = ${say(r.As)} mm², more than the minimum.`,
    `a = A<sub>s</sub>f<sub>y</sub>/(0.85f'<sub>c</sub>b) = ${g(r.a)} mm, and c = a/β₁ = ${g(r.a)}/${g(r.beta)} = ${say(r.c)} mm.`,
    `Check: the strain of the steel is 0.003(d − c)/c = ${g(r.strain)}, more than 0.005, so 0.90 is right.`,
  ],

  refs: ['NSCP 2015 Section 409.6.1 — minimum flexural reinforcement', 'NSCP 2015 Section 422.2 — flexural strength assumptions'],

  // Hand-solved: 1.4(150000)/415 = 506.0; Rn 3.7037, ρ 0.0097541, As 1463.1; a = 85.041, c = 100.05.
  reference_instance: { vars: { b: 300, d: 500, Mu: 250, fc: 28 }, answers: ['506', '1460', '100'] },

  status: 'verified',
  bank_version: null,
};
