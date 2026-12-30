// PSAD-FTG-BIAXIAL-001 — footing with moments both ways: largest and smallest pressure, moment that lifts a corner.
// Situation. Original scenario and wording (ROADMAP §3).
import { biaxialFooting } from '../../../js/models/biaxialFooting.js';
import { figBiaxialFooting } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-BIAXIAL-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.eccentric-loading',
  archetype: 'Footing with moments both ways: largest and smallest pressure, moment that lifts a corner',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 700, max: 2400, step: 50, unit: 'kN' },
    MB: { min: 40, max: 260, step: 10, unit: 'kN·m' },
    ML: { min: 40, max: 320, step: 10, unit: 'kN·m' },
    B: { min: 2, max: 3.6, step: 0.1, unit: 'm' },
    L: { min: 2.4, max: 4.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the footing is longer than wide', test: (v) => v.L >= v.B + 0.3 },
    { rule: 'both moments show', test: (v) => { let r; try { r = biaxialFooting(v); } catch { return false; } return r.pB >= 0.1 && r.pL >= 0.1 && Math.abs(r.pB - r.pL) >= 0.03; } },
    { rule: 'no corner lifts and the pressure is 100 to 350 kPa', test: (v) => { let r; try { r = biaxialFooting(v); } catch { return false; } return r.min >= 0.1 * r.q && r.max >= 100 && r.max <= 350; } },
  ],

  stem: 'A rigid footing {B} m wide and {L} m long carries the corner column of a clinic. At its underside the vertical load is {P:comma} kN, with the weight of the footing and soil. A moment of {MB} kN·m presses harder on the long edge between corners 1 and 2. At the same time a moment of {ML} kN·m presses harder on the short edge between corners 2 and 3. The soil pressure varies in a straight line in both directions.',

  figure: figBiaxialFooting,
  model: biaxialFooting,
  live: null,

  items: [
    {
      ask: 'Determine the pressure at corner 2.',
      pick: 'max', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutMoments', value: (v, r) => r.q },
        { name: 'leftOutMomentAlongLength', value: (v, r) => r.q * (1 + r.pB) },
        { name: 'leftOutMomentAlongWidth', value: (v, r) => r.q * (1 + r.pL) },
        { name: 'swappedSides', value: (v, r) => r.q * (1 + (6 * r.eB) / v.L + (6 * r.eL) / v.B) },
        { name: 'usedHalfOfMoments', value: (v, r) => r.q * (1 + (r.pB + r.pL) / 2) },
        { name: 'multipliedParts', value: (v, r) => r.q * (1 + r.pB) * (1 + r.pL) },
      ],
    },
    {
      ask: 'Determine the pressure at corner 4.',
      pick: 'min', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveCornerOne', value: (v, r) => r.q * (1 + r.pB - r.pL) },
        { name: 'gaveCornerThree', value: (v, r) => r.q * (1 - r.pB + r.pL) },
        { name: 'leftOutMomentAlongLength', value: (v, r) => r.q * (1 - r.pB) },
        { name: 'leftOutMomentAlongWidth', value: (v, r) => r.q * (1 - r.pL) },
        { name: 'swappedSides', value: (v, r) => r.q * (1 - (6 * r.eB) / v.L - (6 * r.eL) / v.B) },
        { name: 'leftOutMoments', value: (v, r) => r.q },
      ],
      valid: (x) => x > 2,
    },
    {
      ask: 'The moment of {ML} kN·m and the vertical load stay the same. How large can the other moment become before the footing starts to lift at a corner?',
      pick: 'limit', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutOtherMoment', value: (v, r) => (v.P * v.B) / 6 },
        { name: 'usedLength', value: (v, r) => ((1 - r.pL) * v.P * v.L) / 6 },
        { name: 'leftOutOtherMomentAndUsedLength', value: (v, r) => (v.P * v.L) / 6 },
        { name: 'gaveIncrease', value: (v, r) => r.limit - v.MB },
        { name: 'subtractedMoments', value: (v, r) => (v.P * v.B) / 6 - v.ML },
        { name: 'usedThird', value: (v, r) => ((1 - r.pL) * v.P * v.B) / 3 },
      ],
      valid: (x, v) => x > v.MB / 2,
    },
  ],

  solution: (v, r) => [
    `Mean pressure: ${v.P}/[${v.B}(${v.L})] = ${g(r.q)} kPa.`,
    `Eccentricities: ${v.MB}/${v.P} = ${g(r.eB)} m along the width and ${v.ML}/${v.P} = ${g(r.eL)} m along the length.`,
    `6e/B = ${g(r.pB)} and 6e/L = ${g(r.pL)}. Their sum is less than 1, so the whole base presses on the soil.`,
    `Corner 2 takes both increases: ${g(r.q)}(1 + ${g(r.pB)} + ${g(r.pL)}) = ${say(r.max)} kPa. Corner 4 takes both reductions: ${g(r.q)}(1 − ${g(r.pB)} − ${g(r.pL)}) = ${say(r.min)} kPa.`,
    `Corner 4 starts to lift when 6e/B = 1 − ${g(r.pL)} = ${g(1 - r.pL)}, so M = ${g(1 - r.pL)}(${v.P})(${v.B})/6 = ${say(r.limit)} kN·m.`,
  ],

  refs: ['Foundation design: rigid footing with eccentricity in two directions'],

  // Hand-solved: 1200/12 = 100; 6(0.1)/3 = 0.2 and 6(0.16667)/4 = 0.25: 145 and 55; 0.75(1200)(3)/6 = 450.
  reference_instance: { vars: { P: 1200, MB: 120, ML: 200, B: 3, L: 4 }, answers: ['145', '55.0', '450'] },

  status: 'verified',
  bank_version: null,
};
