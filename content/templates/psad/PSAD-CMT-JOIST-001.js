// PSAD-CMT-JOIST-001 — full-size joist loaded at the third points: modulus of rupture, modulus of elasticity, shear stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { joistTest } from '../../../js/models/joistTest.js';
import { figJoistTest } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-JOIST-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.timber-testing',
  archetype: 'Full-size joist loaded at the third points: modulus of rupture, modulus of elasticity, shear stress',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 50, max: 100, step: 25, unit: 'mm' },
    d: { min: 100, max: 250, step: 25, unit: 'mm' },
    L: { min: 1.8, max: 4.5, step: 0.3, unit: 'm' },
    P1: { min: 2, max: 12, step: 0.5, unit: 'kN' },
    y1: { min: 5, max: 20, step: 0.5, unit: 'mm' },
    Pm: { min: 6, max: 60, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'the span is 15 to 21 times the depth', test: (v) => 1000 * v.L >= 15 * v.d && 1000 * v.L <= 21 * v.d },
    { rule: 'the modulus of elasticity is 7 to 15 GPa and the rupture stress 25 to 70 MPa', test: (v) => { let r; try { r = joistTest(v); } catch { return false; } return r.E >= 7 && r.E <= 15 && r.R >= 25 && r.R <= 70; } },
    { rule: 'the elastic load is 15 to 45% of the last one', test: (v) => v.P1 >= 0.15 * v.Pm && v.P1 <= 0.45 * v.Pm },
  ],

  stem: 'A full-size floor joist, {b} mm wide and {d} mm deep, is tested on a simple span of {L} m. A testing machine loads it with two equal loads at the third points. While the load and the deflection still grow in proportion, a total load of {P1} kN gives a deflection of {y1} mm at midspan. The joist breaks at a total load of {Pm} kN. For two loads of P/2 at the third points the deflection at midspan is 23PL³/(1296EI). Neglect the weight of the joist.',

  figure: figJoistTest,
  model: joistTest,
  live: null,

  items: [
    {
      ask: 'Determine the modulus of rupture.',
      pick: 'R', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'tookOneLoadAtMidspan', value: (v, r) => 1.5 * r.R },
        { name: 'usedTotalLoadAtEachPoint', value: (v, r) => 2 * r.R },
        { name: 'usedElasticLoad', value: (v, r) => (r.R * v.P1) / v.Pm },
        { name: 'tookUniformLoad', value: (v, r) => 0.75 * r.R },
        { name: 'swappedSides', value: (v, r) => (r.R * v.d) / v.b },
        { name: 'tookHalf', value: (v, r) => r.R / 2 },
      ],
    },
    {
      ask: 'Determine the modulus of elasticity.',
      pick: 'E', unit: 'GPa', sig: 3,
      distractors: [
        { name: 'tookOneLoadAtMidspan', value: (v, r) => (v.P1 * (1000 * v.L) ** 3) / (4 * v.b * v.d ** 3 * v.y1) },
        { name: 'usedLoadAtFailure', value: (v, r) => (r.E * v.Pm) / v.P1 },
        { name: 'tookUniformLoad', value: (v, r) => (5 * v.P1 * (1000 * v.L) ** 3) / (32 * v.b * v.d ** 3 * v.y1) },
        { name: 'usedHalfOfLoad', value: (v, r) => r.E / 2 },
        { name: 'swappedSides', value: (v, r) => (r.E * v.d * v.d) / (v.b * v.b) },
        { name: 'usedLoadAtEachPoint', value: (v, r) => 2 * r.E },
      ],
      valid: (x) => x > 1.5 && x < 40,
    },
    {
      ask: 'Determine the largest horizontal shear stress in the joist when it breaks.',
      pick: 'tau', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutHalfOfLoad', value: (v, r) => 2 * r.tau },
        { name: 'leftOutOneAndHalf', value: (v, r) => r.tau / 1.5 },
        { name: 'usedWholeLoadWithoutFactor', value: (v, r) => (1000 * v.Pm) / (v.b * v.d) },
        { name: 'usedElasticLoad', value: (v, r) => (r.tau * v.P1) / v.Pm },
        { name: 'usedRoundSection', value: (v, r) => (r.tau * 8) / 9 },
        { name: 'tookQuarterOfLoad', value: (v, r) => r.tau / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Each load is ${v.Pm}/2 = ${g(v.Pm / 2)} kN at failure, and the moment between the loads is ${g(v.Pm / 2)}(${g(v.L / 3)}) = ${g(r.M)} kN·m.`,
    `Section modulus: ${v.b}(${v.d})²/6 = ${g((v.b * v.d * v.d) / 6)} mm³. Modulus of rupture: M/S = ${g(r.M)} × 10⁶/${g((v.b * v.d * v.d) / 6)} = ${say(r.R)} MPa.`,
    `I = ${v.b}(${v.d})³/12 = ${g((v.b * v.d ** 3) / 12e6)} × 10⁶ mm⁴. E = 23PL³/(1296Iy) = 23(${g(1000 * v.P1)})(${g(1000 * v.L)})³/[1296(${g((v.b * v.d ** 3) / 12e6)} × 10⁶)(${v.y1})] = ${g(1000 * r.E)} MPa = ${say(r.E)} GPa.`,
    `The end shear is ${g(v.Pm / 2)} kN, so the largest shear stress is 1.5(${g(500 * v.Pm)})/[${v.b}(${v.d})] = ${say(r.tau)} MPa. There is no shear between the loads.`,
  ],

  refs: ['Materials testing: static bending of timber with loads at the third points'],

  // Hand-solved: 20,000(2400)/(50 × 150²) = 42.7; 23(5000)(2400³)/[108(50)(150³)(8)] = 10.9 GPa; 1.5(10,000)/7500 = 2.00.
  reference_instance: { vars: { b: 50, d: 150, L: 2.4, P1: 5, y1: 8, Pm: 20 }, answers: ['42.7', '10.9', '2.00'] },

  status: 'verified',
  bank_version: null,
};
