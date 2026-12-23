// HGE-SOIL-PLATE-001 — plate load test on sand: bearing capacity, allowable load and settlement of a footing.
// Situation. Original scenario and wording (ROADMAP §3).
import { plateLoadTest } from '../../../js/models/plateLoadTest.js';
import { figPlateTest } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-PLATE-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.field-tests',
  archetype: 'Plate load test on sand: bearing capacity, allowable load and settlement of a footing',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    qp: { min: 120, max: 300, step: 10, unit: 'kPa' },
    sp: { min: 3, max: 9, step: 0.5, unit: 'mm' },
    B: { min: 1.2, max: 2.7, step: 0.1, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A load test is made on the surface of a deep bed of uniform dry sand with a square plate, 300 mm on a side. The plate fails at a pressure of {qp} kPa. At one third of that pressure it settles {sp} mm. A planned square footing, {B} m on a side, will also stand on the surface of the sand. Use the usual rules for carrying a plate test on sand over to a footing, with the settlement rule of Terzaghi and Peck.',

  figure: figPlateTest,
  model: plateLoadTest,
  live: null,

  items: [
    {
      ask: 'Determine the ultimate bearing capacity of the footing.',
      pick: 'qu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'tookPlateValue', value: (v, r) => v.qp },
        { name: 'usedAreaRatio', value: (v, r) => v.qp * (v.B / 0.3) ** 2 / 4 },
        { name: 'usedRootOfRatio', value: (v, r) => v.qp * Math.sqrt(v.B / 0.3) },
        { name: 'usedSettlementRule', value: (v, r) => v.qp * ((2 * v.B) / (v.B + 0.3)) ** 2 },
        { name: 'gaveHalf', value: (v, r) => r.qu / 2 },
      ],
    },
    {
      ask: 'Considering a bearing failure only, determine the load the footing can carry with a factor of safety of 3.',
      pick: 'Q', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedPlateValue', value: (v, r) => (v.qp * v.B * v.B) / 3 },
        { name: 'leftOutFactor', value: (v, r) => 3 * r.Q },
        { name: 'usedFactorOfTwo', value: (v, r) => 1.5 * r.Q },
        { name: 'leftOutOneSide', value: (v, r) => (r.qu * v.B) / 3 },
      ],
    },
    {
      ask: 'To limit its settlement, the footing will be loaded only to one third of the pressure at which the plate failed. Determine its settlement then.',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedWidthRatio', value: (v, r) => (v.sp * v.B) / 0.3 },
        { name: 'leftOutSquare', value: (v, r) => (v.sp * 2 * v.B) / (v.B + 0.3) },
        { name: 'tookPlateValue', value: (v, r) => v.sp },
        { name: 'leftOutTwo', value: (v, r) => v.sp * (v.B / (v.B + 0.3)) ** 2 },
        { name: 'usedLimit', value: (v, r) => 4 * v.sp },
      ],
    },
  ],

  solution: (v, r) => [
    `Dry sand has no cohesion, and there is no soil beside a footing on the surface, so only ½γBN<sub>γ</sub> is left. The bearing capacity grows with the width.`,
    `q<sub>u</sub> = ${v.qp}(${v.B}/0.3) = ${say(r.qu)} kPa.`,
    `Q = q<sub>u</sub>B²/3 = ${g(r.qu)}(${v.B})²/3 = ${say(r.Q)} kN.`,
    `Settlement on sand at the same pressure, for a plate of 0.3 m: s = s<sub>p</sub>[2B/(B + 0.3)]² = ${v.sp}[${g(2 * v.B)}/${g(v.B + 0.3)}]² = ${say(r.s)} mm.`,
    `However wide the footing, this rule never gives more than 4 times the settlement of the plate.`,
  ],

  refs: ['Plate load test on cohesionless soil: capacity in proportion to the width', 'Terzaghi and Peck settlement relation for sand'],

  // Hand-solved: 180(6) = 1080; 360(3.24) = 1166; 5(3.6/2.1)² = 14.69.
  reference_instance: { vars: { qp: 180, sp: 5, B: 1.8 }, answers: ['1080', '1170', '14.7'] },

  status: 'verified',
  bank_version: null,
};
