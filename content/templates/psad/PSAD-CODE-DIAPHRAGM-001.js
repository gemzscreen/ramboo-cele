// PSAD-CODE-DIAPHRAGM-001 — floor slab that carries earthquake force to two walls: force on the floor, shear at a wall, chord force.
// Situation. Original scenario and wording (ROADMAP §3).
import { floorDiaphragm } from '../../../js/models/floorDiaphragm.js';
import { figDiaphragm } from '../../../js/figures/pipesAndHangers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-DIAPHRAGM-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.seismic-loads',
  archetype: 'Floor slab that carries earthquake force to two walls: force on the floor, shear at a wall, chord force',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    F2: { min: 100, max: 700, step: 10, unit: 'kN' },
    F3: { min: 150, max: 900, step: 10, unit: 'kN' },
    w2: { min: 1200, max: 4000, step: 100, unit: 'kN' },
    w3: { min: 1000, max: 3500, step: 100, unit: 'kN' },
    Ca: { min: 0.4, max: 0.44, step: 0.04, unit: '' },
    L: { min: 18, max: 45, step: 1, unit: 'm' },
    D: { min: 10, max: 24, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the roof is lighter', test: (v) => v.w3 < v.w2 && v.w3 >= 0.5 * v.w2 },
    { rule: 'the storey forces grow with height', test: (v) => v.F3 / v.w3 >= 1.5 * (v.F2 / v.w2) && v.F3 / v.w3 <= 2.2 * (v.F2 / v.w2) },
    { rule: 'a floor longer than deep', test: (v) => v.L >= 1.4 * v.D && v.L <= 3 * v.D && v.w2 >= 5 * v.L * v.D && v.w2 <= 12 * v.L * v.D },
    { rule: 'the formula and the lower limit differ', test: (v) => { let r; try { r = floorDiaphragm(v); } catch { return false; } return r.Fs >= 0.55 * r.lo && r.Fs <= 1.7 * r.lo && Math.abs(r.Fs - r.lo) >= 0.07 * r.lo; } },
  ],

  stem: 'A two-storey concrete building has concrete walls only at its two ends, {L} m apart. For an earthquake parallel to these walls, the analysis gives seismic forces of {F2} kN on the second floor and {F3} kN on the roof. The second floor weighs {w2} kN, and the roof weighs {w3} kN. C<sub>a</sub> = {Ca} and I = 1.0. The second-floor slab works as a stiff beam lying flat, {D} m deep, that carries its force to the two walls. The force on the slab is F<sub>p</sub> = (ΣF<sub>i</sub>/Σw<sub>i</sub>)w<sub>p</sub>, summed from this floor up, but not less than 0.5C<sub>a</sub>Iw<sub>p</sub> and not more than 1.0C<sub>a</sub>Iw<sub>p</sub>.',

  figure: figDiaphragm,
  model: floorDiaphragm,
  live: null,

  items: [
    {
      ask: 'Determine the design force on the second-floor slab.',
      pick: 'Fp', unit: 'kN', sig: 3,
      distractors: [
        { name: 'formulaOnly', value: (v, r) => r.Fs },
        { name: 'lowerLimit', value: (v, r) => r.lo },
        { name: 'upperLimit', value: (v, r) => r.hi },
        { name: 'storeyForce', value: (v, r) => v.F2 },
        { name: 'allForces', value: (v, r) => v.F2 + v.F3 },
        { name: 'meanForce', value: (v, r) => (v.F2 + v.F3) / 2 },
        { name: 'roofWeight', value: (v, r) => ((v.F2 + v.F3) * v.w3) / (v.w2 + v.w3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fp) >= 0.03 * r.Fp,
    },
    {
      ask: 'How large is the shear per meter in the slab along each end wall? The force is spread evenly over the length of the slab.',
      pick: 'q', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'oneWall', value: (v, r) => r.Fp / v.D },
        { name: 'alongLength', value: (v, r) => r.Fp / (2 * v.L) },
        { name: 'perLength', value: (v, r) => r.Fp / v.L },
        { name: 'storeyForce', value: (v, r) => v.F2 / (2 * v.D) },
        { name: 'peakOfParabola', value: (v, r) => (1.5 * r.Fp) / (2 * v.D) },
        { name: 'allForces', value: (v, r) => (v.F2 + v.F3) / (2 * v.D) },
        { name: 'otherValue', value: (v, r) => (r.Fp === r.lo ? r.Fs : r.lo) / (2 * v.D) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'What tension must the bars along the edge of the slab carry in the middle of its length? Take the full depth of the slab as the lever arm.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'pointLoad', value: (v, r) => (r.Fp * v.L) / (4 * v.D) },
        { name: 'fixedEnds', value: (v, r) => (r.Fp * v.L) / (12 * v.D) },
        { name: 'inverted', value: (v, r) => (r.Fp * v.D) / (8 * v.L) },
        { name: 'halfForce', value: (v, r) => (r.Fp * v.L) / (16 * v.D) },
        { name: 'storeyForce', value: (v, r) => (v.F2 * v.L) / (8 * v.D) },
        { name: 'otherValue', value: (v, r) => ((r.Fp === r.lo ? r.Fs : r.lo) * v.L) / (8 * v.D) },
        { name: 'allForces', value: (v, r) => ((v.F2 + v.F3) * v.L) / (8 * v.D) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
  ],

  solution: (v, r) => [
    `The formula gives F<sub>p</sub> = (${v.F2} + ${v.F3})(${v.w2})/(${v.w2} + ${v.w3}) = ${g(r.Fs)} kN. The limits are 0.5(${v.Ca})(${v.w2}) = ${g(r.lo)} kN and ${v.Ca}(${v.w2}) = ${g(r.hi)} kN. ${r.Fs < r.lo ? 'The lower limit governs' : 'The formula governs'}: F<sub>p</sub> = ${say(r.Fp)} kN.`,
    `Each wall takes one half of the force, spread over the depth of the slab: ${g(r.Fp)}/[2(${v.D})] = ${say(r.q)} kN/m.`,
    `The slab bends like a simple beam between the walls: M = F<sub>p</sub>L/8 = ${g(r.Fp)}(${v.L})/8 = ${g(r.M)} kN·m. The bars along the two edges form the couple: ${g(r.M)}/${v.D} = ${say(r.C)} kN. The earthquake acts in both directions, so both edges need these bars.`,
  ],

  refs: ['NSCP 2015, Section 208: diaphragms'],

  // Hand-solved: 900(2400)/4400 = 490.909; limit 0.22(2400) = 528 governs; 528/30 = 17.6; 528(32)/(8 x 15) = 140.8.
  reference_instance: { vars: { F2: 350, F3: 550, w2: 2400, w3: 2000, Ca: 0.44, L: 32, D: 15 }, answers: ['528', '17.6', '141'] },

  status: 'verified',
  bank_version: null,
};
