// PSAD-RC-JOINT-001 — construction joint in shear: strength by shear friction, upper limit, bars needed.
// Situation. Original scenario and wording (ROADMAP §3).
import { roughJoint } from '../../../js/models/roughJoint.js';
import { figRoughJoint } from '../../../js/figures/weldsAndLadders.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-JOINT-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Construction joint in shear: strength by shear friction, upper limit, bars needed',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 300, max: 450, step: 50, unit: 'mm' },
    h: { min: 450, max: 700, step: 50, unit: 'mm' },
    fc: { min: 21, max: 28, step: 3.5, unit: 'MPa' },
    n: { min: 6, max: 12, step: 2, unit: 'bars' },
    D: { min: 12, max: 20, step: 4, unit: 'mm' },
    V: { min: 150, max: 600, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'the bars govern and the shear needs another number of bars', test: (v) => { let r; try { r = roughJoint(v); } catch { return false; } return r.R <= 0.95 * r.lim && v.V <= 0.9 * r.lim && r.N !== v.n && r.N >= 4 && r.N <= 14; } },
  ],

  stem: 'The casting of a normal-weight concrete girder is stopped at an upright joint. The section is {b} mm wide and {h} mm high, with f′<sub>c</sub> = {fc} MPa. The hardened face is cleaned and roughened to a depth of 6 mm. A total of {n} bars of {D} mm with f<sub>y</sub> = 420 MPa cross the joint at right angles and are anchored on both sides. They are not needed for bending. Use shear friction with μ = 1.0 and φ = 0.75.',

  figure: figRoughJoint,
  model: roughJoint,
  live: null,

  items: [
    {
      ask: 'Determine the design shear strength that the bars give to the joint.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.R / 0.75 },
        { name: 'usedShearYield', value: (v, r) => 0.6 * r.R },
        { name: 'usedNotRoughened', value: (v, r) => 0.6 * r.R / 0.75 },
        { name: 'usedCastTogether', value: (v, r) => 1.4 * r.R },
        { name: 'usedPhiNine', value: (v, r) => 1.2 * r.R },
        { name: 'oneFace', value: (v, r) => r.R / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.05 * Math.abs(r.R),
    },
    {
      ask: 'The nominal strength V<sub>n</sub> may not pass the smallest of 0.2f′<sub>c</sub>A<sub>c</sub>, (3.3 + 0.08f′<sub>c</sub>)A<sub>c</sub> and 11A<sub>c</sub>, in N. Determine the upper limit of φV<sub>n</sub>.',
      pick: 'lim', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.lim / 0.75 },
        { name: 'usedLargest', value: (v, r) => (0.75 * 11 * v.b * v.h) / 1000 },
        { name: 'usedPhiNine', value: (v, r) => 1.2 * r.lim },
        { name: 'usedOneWay', value: (v, r) => (0.75 * 0.17 * Math.sqrt(v.fc) * v.b * v.h) / 1000 },
        { name: 'usedConstantOnly', value: (v, r) => (0.75 * 3.3 * v.b * v.h) / 1000 },
        { name: 'usedTwoWay', value: (v, r) => (0.75 * 0.33 * Math.sqrt(v.fc) * v.b * v.h) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.lim) >= 0.04 * r.lim,
    },
    {
      ask: 'What is the least number of these bars for a factored shear of {V} kN?',
      pick: 'N', unit: 'bars', sig: 3, decimals: 0,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => Math.ceil(0.75 * r.need) },
        { name: 'usedShearYield', value: (v, r) => Math.ceil(r.need / 0.6) },
        { name: 'oneBarLess', value: (v, r) => r.N - 1 },
        { name: 'usedCastTogether', value: (v, r) => Math.ceil(r.need / 1.4) },
        { name: 'gavePresentBars', value: (v, r) => v.n },
        { name: 'twoMore', value: (v, r) => r.N + 2 },
        { name: 'oneMore', value: (v, r) => r.N + 1 },
      ],
      valid: (x, v, r) => Number.isInteger(x) && x > 0 && x !== r.N,
    },
  ],

  solution: (v, r) => [
    `Bars: ${v.n}(π/4)(${v.D})² = ${g(r.As)} mm². When the joint slips, its rough faces ride up and pull the bars to yield, and the bars press the faces together. φV<sub>n</sub> = 0.75(1.0)(${g(r.As)})(420)/1000 = ${say(r.R)} kN.`,
    `0.2(${v.fc}) = ${g(0.2 * v.fc)}, 3.3 + 0.08(${v.fc}) = ${g(3.3 + 0.08 * v.fc)} and 11 MPa: the smallest is ${g(r.s)} MPa. 0.75(${g(r.s)})(${v.b})(${v.h})/1000 = ${say(r.lim)} kN, so the bars govern.`,
    `One bar gives 0.75(${g(r.Ab)})(420)/1000 = ${g(0.315 * r.Ab)} kN. ${v.V}/${g(0.315 * r.Ab)} = ${g(r.need)}, so ${r.N} bars are needed.`,
  ],

  refs: ['NSCP 2015 Section 422.9: shear friction'],

  // Hand-solved: 507; 748; 7.
  reference_instance: { vars: { b: 300, h: 600, fc: 28, n: 8, D: 16, V: 400 }, answers: ['507', '748', '7'] },

  status: 'verified',
  bank_version: null,
};
