// HGE-CONS-TWOFOOT-001 — two footings on clay: settlement, width for equal settlement, settlement at equal pressure.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoFootings } from '../../../js/models/twoFootings.js';
import { figTwoFootings } from '../../../js/figures/jetsAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONS-TWOFOOT-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.immediate-secondary',
  archetype: 'Two footings on clay: settlement, width for equal settlement, settlement at equal pressure',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P1: { min: 300, max: 700, step: 25, unit: 'kN' },
    P2: { min: 500, max: 1500, step: 25, unit: 'kN' },
    B: { min: 1.4, max: 2.4, step: 0.1, unit: 'm' },
    E: { min: 10, max: 25, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the second load is clearly larger', test: (v) => v.P2 >= 1.4 * v.P1 && v.P2 <= 2.2 * v.P1 },
    { rule: 'the pressure is 80 to 180 kPa', test: (v) => v.P1 / v.B ** 2 >= 80 && v.P1 / v.B ** 2 <= 180 },
    { rule: 'the settlement is 6 to 30 mm', test: (v) => { let r; try { r = twoFootings(v); } catch { return false; } return r.S >= 6 && r.S <= 30; } },
  ],

  stem: 'Two columns of a building stand on square rigid footings on a deep layer of saturated clay. The first carries {P1} kN on a footing {B} m wide. The second carries {P2} kN. For the immediate settlement use S = 0.82qB(1 − μ²)/E, with E = {E} MPa and μ = 0.5. The footings are far enough apart not to disturb each other.',

  figure: figTwoFootings,
  model: twoFootings,
  live: null,

  items: [
    {
      ask: 'Determine the immediate settlement of the first footing.',
      pick: 'S', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutPoisson', value: (v, r) => r.S / 0.75 },
        { name: 'leftOutShape', value: (v, r) => r.S / 0.82 },
        { name: 'halfPoisson', value: (v, r) => (r.S * 0.5) / 0.75 },
        { name: 'loadForPressure', value: (v, r) => (r.S * v.B) / 2 },
        { name: 'plusPoisson', value: (v, r) => (r.S * 1.25) / 0.75 },
        { name: 'halfWidth', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'How wide must the second footing be to settle by the same amount?',
      pick: 'B2', unit: 'm', sig: 3,
      distractors: [
        { name: 'samePressure', value: (v, r) => r.Bp },
        { name: 'sameWidth', value: (v, r) => v.B },
        { name: 'cubeRoot', value: (v, r) => v.B * Math.cbrt(v.P2 / v.P1) },
        { name: 'squared', value: (v, r) => v.B * (v.P2 / v.P1) ** 1.5 },
        { name: 'difference', value: (v, r) => v.B * (1 + (v.P2 - v.P1) / v.P2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B2) >= 0.03 * r.B2,
    },
    {
      ask: 'Suppose instead that the second footing gets a new width, so that its soil pressure equals that of the first. How much does it settle?',
      pick: 'Sp', unit: 'mm', sig: 3,
      distractors: [
        { name: 'sameAsFirst', value: (v, r) => r.S },
        { name: 'byLoad', value: (v, r) => (r.S * v.P2) / v.P1 },
        { name: 'lessForWider', value: (v, r) => r.S * Math.sqrt(v.P1 / v.P2) },
        { name: 'difference', value: (v, r) => r.Sp - r.S },
        { name: 'cubeRoot', value: (v, r) => r.S * Math.cbrt(v.P2 / v.P1) },
        { name: 'squared', value: (v, r) => r.S * (v.P2 / v.P1) ** 1.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Sp) >= 0.03 * r.Sp,
    },
  ],

  solution: (v, r) => [
    `q = ${v.P1}/${v.B}² = ${g(v.P1 / v.B ** 2)} kPa. S = 0.82(${g(v.P1 / v.B ** 2)})(${v.B})(1 − 0.25)/${1000 * v.E} = ${g(r.S / 1000)} m = ${say(r.S)} mm.`,
    `Since q = P/B², the settlement is in proportion to P/B. Equal settlement needs ${v.P2}/B = ${v.P1}/${v.B}, so B = ${say(r.B2)} m. The pressure under it is then only ${g(v.P2 / r.B2 ** 2)} kPa.`,
    `Equal pressure needs B = ${v.B}√(${v.P2}/${v.P1}) = ${g(r.Bp)} m. At the same pressure the settlement grows with the width: ${g(r.S)}(${g(r.Bp)}/${v.B}) = ${say(r.Sp)} mm. A wider footing presses on deeper soil. So footings made for one allowable pressure do not settle equally, and the building may crack.`,
  ],

  refs: ['Foundation settlement: immediate settlement of rigid footings on clay'],

  // Hand-solved: 12.3; 4.5; 18.5.
  reference_instance: { vars: { P1: 400, P2: 800, B: 2, E: 10 }, answers: ['12.3', '4.00', '17.4'] },

  status: 'verified',
  bank_version: null,
};
