// PSAD-CMT-RUPTURE-001 — bending test of concrete beams: modulus of rupture inside and outside the middle third.
// Situation. Original scenario and wording (ROADMAP §3).
import { beamBreak } from '../../../js/models/beamBreak.js';
import { figBeamBreak } from '../../../js/figures/chasesAndClay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-RUPTURE-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.concrete-testing',
  archetype: 'Bending test of concrete beams: modulus of rupture inside and outside the middle third',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 150, max: 150, step: 10, unit: 'mm' },
    d: { min: 150, max: 150, step: 10, unit: 'mm' },
    L: { min: 450, max: 450, step: 150, unit: 'mm' },
    P: { min: 22, max: 42, step: 0.5, unit: 'kN' },
    Q: { min: 22, max: 42, step: 0.5, unit: 'kN' },
    x: { min: 8, max: 20, step: 1, unit: 'mm' },
    fc: { min: 21, max: 42, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the beams are a little stronger than the code value, and alike', test: (v) => { let r; try { r = beamBreak(v); } catch { return false; } return r.over >= 1.06 && r.over <= 1.5 && Math.abs(v.P - v.Q) <= 4 && v.P !== v.Q; } },
  ],

  stem: 'Two concrete beams, {b} mm wide and {d} mm deep, are tested on a span of {L} mm with two equal loads at the third points. The first beam breaks inside the middle third under a total load of {P} kN. The second breaks {x} mm outside the middle third under a total load of {Q} kN. The weight of the beams may be neglected. Cylinders of the same normal-weight concrete have a strength of {fc} MPa.',

  figure: figBeamBreak,
  model: beamBreak,
  live: null,

  items: [
    {
      ask: 'Determine the modulus of rupture of the first beam.',
      pick: 'R', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedCenterLoad', value: (v, r) => 1.5 * r.R },
        { name: 'tookHalf', value: (v, r) => r.R / 2 },
        { name: 'leftOutSectionFactor', value: (v, r) => r.R / 6 },
        { name: 'usedLoadForEachPoint', value: (v, r) => 2 * r.R },
        { name: 'usedQuarterPoints', value: (v, r) => 0.75 * r.R },
        { name: 'usedWrongMomentArm', value: (v, r) => 1.25 * r.R },
      ],
    },
    {
      ask: 'A break up to 5% of the span outside the middle third still counts, if the moment at the break is used. Determine the modulus of rupture of the second beam.',
      pick: 'R2', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedWholeThird', value: (v, r) => (1000 * v.Q * v.L) / (v.b * v.d * v.d) },
        { name: 'addedDistance', value: (v, r) => (3000 * v.Q * (v.L / 3 + v.x)) / (v.b * v.d * v.d) },
        { name: 'usedWholeLoad', value: (v, r) => 2 * r.R2 },
        { name: 'measuredFromMidspan', value: (v, r) => (3000 * v.Q * (v.L / 2 - v.x)) / (v.b * v.d * v.d) },
        { name: 'tookHalf', value: (v, r) => r.R2 / 2 },
        { name: 'usedCenterLoad', value: (v, r) => (1500 * v.Q * v.L) / (v.b * v.d * v.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R2) >= 0.05 * Math.abs(r.R2),
    },
    {
      ask: 'By how many percent is the modulus of rupture of the first beam above the value 0.62√f′<sub>c</sub> of NSCP 2015?',
      pick: 'pct', unit: '%', sig: 3,
      distractors: [
        { name: 'dividedByTestValue', value: (v, r) => 100 * (1 - 1 / r.over) },
        { name: 'usedOldFactor', value: (v, r) => 100 * (r.R / (0.7 * Math.sqrt(v.fc)) - 1) },
        { name: 'usedSecondBeam', value: (v, r) => 100 * (r.R2 / r.code - 1) },
        { name: 'gaveRatio', value: (v, r) => 100 * r.over },
        { name: 'gaveDifference', value: (v, r) => 100 * (r.R - r.code) },
        { name: 'usedOneThirdFactor', value: (v, r) => 100 * (r.R / (0.5 * Math.sqrt(v.fc)) - 1) },
      ],
      valid: (x, v, r) => x > 1 && Math.abs(x - r.pct) >= 0.05 * Math.abs(r.pct),
    },
  ],

  solution: (v, r) => [
    `Between the loads the moment is (P/2)(L/3) = PL/6, and the section modulus is bd²/6. So the modulus of rupture is PL/(bd²) = ${v.P}(1000)(${v.L})/[${v.b}(${v.d})²] = ${say(r.R)} MPa.`,
    `The second break is ${v.L / 3} − ${v.x} = ${r.a} mm from the nearer support. The moment there is (Q/2)(${r.a}), so the modulus is 3Qa/(bd²) = 3(${v.Q})(1000)(${r.a})/[${v.b}(${v.d})²] = ${say(r.R2)} MPa. The limit is 0.05(${v.L}) = ${0.05 * v.L} mm, so the test counts.`,
    `Code value: 0.62√${v.fc} = ${g(r.code)} MPa. The first beam is 100(${g(r.R)}/${g(r.code)} − 1) = ${say(r.pct)}% above it.`,
  ],

  refs: ['Materials testing: flexural strength with third-point loading; NSCP 2015 Section 419.2.3'],

  // Hand-solved: 30(450)/3375 = 4.00; 3(32)(135)/3375 = 3.84; 4/3.1 = 1.290.
  reference_instance: { vars: { b: 150, d: 150, L: 450, P: 30, Q: 32, x: 15, fc: 25 }, answers: ['4.00', '3.84', '29.0'] },

  status: 'verified',
  bank_version: null,
};
