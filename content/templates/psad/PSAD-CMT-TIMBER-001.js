// PSAD-CMT-TIMBER-001 — bending test of clear timber: modulus of rupture, modulus of elasticity, shear stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { timberBending } from '../../../js/models/timberBending.js';
import { figTimberTest } from '../../../js/figures/testsAndLimits.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-TIMBER-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.timber-testing',
  archetype: 'Bending test of clear timber: modulus of rupture, modulus of elasticity, shear stress',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Pm: { min: 5, max: 12, step: 0.2, unit: 'kN' },
    P1: { min: 1.5, max: 4, step: 0.1, unit: 'kN' },
    y1: { min: 2.5, max: 7, step: 0.1, unit: 'mm' },
  },
  constraints: [
    { rule: 'the reading is taken at 25% to 45% of the largest load', test: (v) => v.P1 >= 0.25 * v.Pm && v.P1 <= 0.45 * v.Pm },
    { rule: 'modulus of elasticity from 7 to 16 GPa', test: (v) => { const x = timberBending(v).moe; return x >= 7 && x <= 16; } },
  ],

  stem: 'A clear piece of timber, 50 mm wide and 50 mm deep, is tested in bending on a simple span of 710 mm with a load at midspan. It breaks at {Pm} kN. Earlier in the test, while the load and the deflection still grew in proportion, a load of {P1} kN gave a deflection of {y1} mm at midspan. Neglect the weight of the piece and the deflection from shear.',

  figure: figTimberTest,
  model: timberBending,
  live: null,

  items: [
    {
      ask: 'Determine the modulus of rupture.',
      pick: 'mor', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedThirdPointLoads', value: (v, r) => (2 * r.mor) / 3 },
        { name: 'usedUniformLoad', value: (v, r) => r.mor / 2 },
        { name: 'usedWholeLoadTimesSpan', value: (v, r) => 4 * r.mor },
        { name: 'usedLoadInStraightPart', value: (v, r) => (r.mor * v.P1) / v.Pm },
        { name: 'leftOutHalfDepth', value: (v, r) => 2 * r.mor },
      ],
    },
    {
      ask: 'Determine the modulus of elasticity.',
      pick: 'moe', unit: 'GPa', sig: 3,
      distractors: [
        { name: 'usedLargestLoad', value: (v, r) => (r.moe * v.Pm) / v.P1 },
        { name: 'usedUniformLoad', value: (v, r) => (5 / 8) * r.moe },
        { name: 'usedFixedEnds', value: (v, r) => r.moe / 4 },
        { name: 'leftOutTwelve', value: (v, r) => r.moe / 12 },
      ],
    },
    {
      ask: 'Determine the largest horizontal shear stress at the breaking load.',
      pick: 'shear', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedWholeLoad', value: (v, r) => 2 * r.shear },
        { name: 'usedAverageShear', value: (v, r) => r.shear / 1.5 },
        { name: 'usedCircularSection', value: (v, r) => (r.shear * (4 / 3)) / 1.5 },
        { name: 'usedLoadOverArea', value: (v, r) => r.shear / 0.75 },
        { name: 'usedLoadInStraightPart', value: (v, r) => (r.shear * v.P1) / v.Pm },
      ],
    },
  ],

  solution: (v, r) => [
    `Moment at midspan: PL/4 = ${v.Pm}(710)/4 = ${g((v.Pm * 710) / 4)} kN·mm.`,
    `Modulus of rupture: 6M/(bh²) = 6(${g((v.Pm * 710) / 4)})(10³)/[50(50)²] = ${say(r.mor)} MPa.`,
    `Modulus of elasticity: I = 50(50)³/12 = ${g(r.I)} mm⁴. E = PL³/(48Iδ) = ${v.P1}(10³)(710)³/[48(${g(r.I)})(${v.y1})] = ${g(1000 * r.moe)} MPa, or ${formatSig(r.moe, 3)} GPa.`,
    `Shear: V = ${v.Pm}/2 = ${g(v.Pm / 2)} kN. τ = 1.5V/(bh) = 1.5(${g((1000 * v.Pm) / 2)})/(50 × 50) = ${say(r.shear)} MPa.`,
  ],

  refs: ['Static bending test of small clear timber specimens', 'Beam deflection under a load at midspan: PL³/(48EI)'],

  // Hand-solved: 9.2(710)/4 = 1633; 6(1.633e6)/125,000 = 78.38; 3000(710)³/(48 × 520,833 × 4) = 10,737; 0.75(9200)/2500 = 2.76.
  reference_instance: { vars: { Pm: 9.2, P1: 3, y1: 4 }, answers: ['78.4', '10.7', '2.76'] },

  status: 'verified',
  bank_version: null,
};
