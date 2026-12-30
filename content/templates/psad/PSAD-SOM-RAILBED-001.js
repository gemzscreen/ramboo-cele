// PSAD-SOM-RAILBED-001 — rail on ballast as a beam on an elastic bed: moment, deflection, load on a sleeper.
// Situation. Original scenario and wording (ROADMAP §3).
import { railBed } from '../../../js/models/railBed.js';
import { figRailBed } from '../../../js/figures/leavesAndLids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-RAILBED-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-stresses',
  archetype: 'Rail on ballast as a beam on an elastic bed: moment, deflection, load on a sleeper',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 50, max: 140, step: 5, unit: 'kN' },
    I: { min: 10, max: 32, step: 1, unit: '× 10⁶ mm⁴' },
    k: { min: 12, max: 45, step: 1, unit: 'N/mm²' },
    s: { min: 550, max: 750, step: 50, unit: 'mm' },
  },
  constraints: [
    { rule: 'a common deflection of a track', test: (v) => { let r; try { r = railBed(v); } catch { return false; } return r.y >= 1.2 && r.y <= 5; } },
    { rule: 'the sleepers are close for this rail', test: (v) => { let r; try { r = railBed(v); } catch { return false; } return r.B * v.s >= 0.4 && r.B * v.s <= 0.78; } },
  ],

  stem: 'A railway rail lies on sleepers that are {s} mm apart, and the sleepers lie on ballast. For the design, the rail is a long beam on an elastic bed: each millimeter of rail presses the bed with a force ky, where y is the deflection and k = {k} N/mm². The rail has I = {I} × 10⁶ mm⁴ and E = 200 GPa. One wheel presses on the rail with {P} kN. For such a beam β = [k/(4EI)]<sup>1/4</sup>. Under the wheel, the moment is P/(4β) and the deflection is Pβ/(2k).',

  figure: figRailBed,
  model: railBed,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment in the rail under the wheel.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutFour', value: (v, r) => r.M / Math.SQRT2 },
        { name: 'twoForFour', value: (v, r) => 2 * r.M },
        { name: 'simpleBeam', value: (v, r) => (v.P * v.s) / 4000 },
        { name: 'fixedBeam', value: (v, r) => (v.P * v.s) / 8000 },
        { name: 'twoInRoot', value: (v, r) => r.M / 2 ** 0.25 },
        { name: 'doubleI', value: (v, r) => r.M * 2 ** 0.25 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Determine the deflection of the rail under the wheel.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutFour', value: (v, r) => r.y * Math.SQRT2 },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.y },
        { name: 'quarter', value: (v, r) => r.y / 2 },
        { name: 'spreadOnSpacing', value: (v, r) => (1000 * v.P) / (v.k * v.s) },
        { name: 'twoInRoot', value: (v, r) => r.y * 2 ** 0.25 },
        { name: 'doubleI', value: (v, r) => r.y / 2 ** 0.25 },
        { name: 'threeSleepers', value: (v, r) => (1000 * v.P) / (3 * v.k * v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'A sleeper lies directly under the wheel. Take the pressure of the rail as uniform over one spacing of the sleepers. How much load does this sleeper get?',
      pick: 'Q', unit: 'kN', sig: 3,
      distractors: [
        { name: 'wholeWheel', value: (v, r) => v.P },
        { name: 'halfWheel', value: (v, r) => v.P / 2 },
        { name: 'thirdOfWheel', value: (v, r) => v.P / 3 },
        { name: 'leftOutFour', value: (v, r) => r.Q * Math.SQRT2 },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.Q },
        { name: 'halfSpacing', value: (v, r) => r.Q / 2 },
        { name: 'quarter', value: (v, r) => v.P / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
  ],

  solution: (v, r) => [
    `4EI = 4(200 000)(${v.I} × 10⁶) = ${g(0.8 * v.I)} × 10¹² N·mm². β = [${v.k}/(${g(0.8 * v.I)} × 10¹²)]<sup>1/4</sup> = ${g(1000 * r.B)} × 10⁻³ per mm. M = P/(4β) = ${1000 * v.P}/[4(${g(1000 * r.B)} × 10⁻³)] = ${g(r.M * 1e6)} N·mm = ${say(r.M)} kN·m.`,
    `y = Pβ/(2k) = ${1000 * v.P}(${g(1000 * r.B)} × 10⁻³)/[2(${v.k})] = ${say(r.y)} mm.`,
    `The rail presses the bed with ky = ${v.k}(${g(r.y)}) = ${g(r.q)} N/mm under the wheel. Over one spacing this is ${g(r.q)}(${v.s}) = ${g(1000 * r.Q)} N = ${say(r.Q)} kN, or ${g((100 * r.Q) / v.P)}% of the wheel load. The stiff rail spreads the rest to the sleepers on both sides.`,
  ],

  refs: ['Strength of materials: beams on elastic foundation'],

  // Hand-solved: 24 x 10^6, 30: B^4 = 30/1.92e13 = 1.5625e-12, B = 1.11803e-3; 100 kN: 25/1.11803 = 22.3607; 111.803/60 = 1.86339; 30(1.86339)(600) = 33.541 kN.
  reference_instance: { vars: { P: 100, I: 24, k: 30, s: 600 }, answers: ['22.4', '1.86', '33.5'] },

  status: 'verified',
  bank_version: null,
};
