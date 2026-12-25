// HGE-CONSOL-TWOCLAYS-001 — square footing above two clay layers: added pressure in the upper clay, its settlement, whole settlement.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoClays } from '../../../js/models/twoClays.js';
import { figTwoClays } from '../../../js/figures/barriersAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-TWOCLAYS-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.primary-consolidation',
  archetype: 'Square footing above two clay layers: added pressure in the upper clay, its settlement, whole settlement',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 400, max: 2000, step: 50, unit: 'kN' },
    B: { min: 1.5, max: 4, step: 0.25, unit: 'm' },
    t: { min: 0.5, max: 1.5, step: 0.25, unit: 'm' },
    a: { min: 1, max: 3, step: 0.5, unit: 'm' },
    b: { min: 2, max: 5, step: 0.5, unit: 'm' },
    m: { min: 0.2, max: 0.8, step: 0.05, unit: '× 10⁻³ m²/kN' },
    n: { min: 0.05, max: 0.4, step: 0.05, unit: '× 10⁻³ m²/kN' },
  },
  constraints: [
    { rule: 'a settlement of a real footing', test: (v) => { let r; try { r = twoClays(v); } catch { return false; } return r.s >= 8 && r.s <= 90; } },
    { rule: 'the lower clay is firmer', test: (v) => v.n <= 0.8 * v.m },
    { rule: 'a footing that the ground can carry', test: (v) => v.P <= 200 * v.B * v.B },
  ],

  stem: 'A square footing {B} m by {B} m carries {P:comma} kN at the ground. Below it are {t} m of dense sand, then a clay layer {a} m thick and a firmer clay layer {b} m thick, and then rock. The coefficient of volume compressibility is {m} × 10⁻³ m²/kN in the upper clay and {n} × 10⁻³ m²/kN in the lower clay. The added pressure spreads by the 2:1 method, 1 horizontal to 2 vertical. Use the value at the middle of each layer.',

  figure: figTwoClays,
  model: twoClays,
  live: null,

  items: [
    {
      ask: 'What pressure does the footing add at the middle of the upper clay?',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noSpread', value: (v, r) => v.P / (v.B * v.B) },
        { name: 'atTheTop', value: (v, r) => v.P / (v.B + v.t) ** 2 },
        { name: 'atTheBottom', value: (v, r) => v.P / (v.B + v.t + v.a) ** 2 },
        { name: 'oneDirection', value: (v, r) => v.P / (v.B * (v.B + v.t + v.a / 2)) },
        { name: 'spreadTwice', value: (v, r) => v.P / (v.B + 2 * v.t + v.a) ** 2 },
        { name: 'sandLeftOut', value: (v, r) => v.P / (v.B + v.a / 2) ** 2 },
        { name: 'half', value: (v, r) => r.p / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'How much does the upper clay settle?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'atTheTop', value: (v, r) => (v.m * v.a * v.P) / (v.B + v.t) ** 2 },
        { name: 'noSpread', value: (v, r) => (v.m * v.a * v.P) / (v.B * v.B) },
        { name: 'halfLayer', value: (v, r) => r.s / 2 },
        { name: 'lowerValue', value: (v, r) => v.n * v.a * r.p },
        { name: 'sandToo', value: (v, r) => v.m * (v.a + v.t) * r.p },
        { name: 'atTheBottom', value: (v, r) => (v.m * v.a * v.P) / (v.B + v.t + v.a) ** 2 },
        { name: 'double', value: (v, r) => 2 * r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'How much does the footing settle in all? Neglect the sand.',
      pick: 'S', unit: 'mm', sig: 3,
      distractors: [
        { name: 'samePressure', value: (v, r) => r.s + v.n * v.b * r.p },
        { name: 'lowerOnly', value: (v, r) => v.n * v.b * r.q },
        { name: 'oneLayer', value: (v, r) => v.m * (v.a + v.b) * r.p },
        { name: 'upperTwice', value: (v, r) => 2 * r.s },
        { name: 'lowerAtItsTop', value: (v, r) => r.s + (v.n * v.b * v.P) / (v.B + v.t + v.a) ** 2 },
        { name: 'upperValueBelow', value: (v, r) => r.s + v.m * v.b * r.q },
        { name: 'half', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
  ],

  solution: (v, r) => [
    `The middle of the upper clay is ${v.t} + ${v.a / 2} = ${g(v.t + v.a / 2)} m below the footing. There the load covers a square with a side of ${g(v.B + v.t + v.a / 2)} m: ${v.P}/${g(v.B + v.t + v.a / 2)}² = ${say(r.p)} kPa.`,
    `Settlement = m<sub>v</sub>ΔpH = ${v.m} × 10⁻³(${g(r.p)})(${v.a}) = ${g(r.s / 1000)} m = ${say(r.s)} mm.`,
    `The middle of the lower clay is ${g(v.t + v.a + v.b / 2)} m below the footing: ${v.P}/${g(v.B + v.t + v.a + v.b / 2)}² = ${g(r.q)} kPa. It settles ${v.n}(${g(r.q)})(${v.b}) = ${g(v.n * v.b * r.q)} mm. In all: ${g(r.s)} + ${g(v.n * v.b * r.q)} = ${say(r.S)} mm. The pressure falls fast with depth, so soft soil near the footing counts most.`,
  ],

  refs: ['Soil mechanics: settlement with the coefficient of volume compressibility'],

  // Hand-solved: 900/25 = 36; 0.4(2)(36) = 28.8; 900/64 = 14.0625: 28.8 + 14.0625 = 42.8625.
  reference_instance: { vars: { P: 900, B: 3, t: 1, a: 2, b: 4, m: 0.4, n: 0.25 }, answers: ['36.0', '28.8', '42.9'] },

  status: 'verified',
  bank_version: null,
};
