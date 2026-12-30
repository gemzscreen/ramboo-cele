// PSAD-FTG-RINGFOOTING-001 — ring footing of a water tower: largest pressure when full, smallest when empty, moment that lifts the edge.
// Situation. Original scenario and wording (ROADMAP §3).
import { ringFooting } from '../../../js/models/ringFooting.js';
import { figRingFooting } from '../../../js/figures/spansAndStrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-RINGFOOTING-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.eccentric-loading',
  archetype: 'Ring footing of a water tower: largest pressure when full, smallest when empty, moment that lifts the edge',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Do: { min: 8, max: 14, step: 0.5, unit: 'm' },
    Di: { min: 4, max: 10, step: 0.5, unit: 'm' },
    P: { min: 3000, max: 12000, step: 100, unit: 'kN' },
    Pe: { min: 1500, max: 6000, step: 50, unit: 'kN' },
    M: { min: 500, max: 6000, step: 50, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'a ring of common width', test: (v) => v.Di >= 0.45 * v.Do && v.Di <= 0.75 * v.Do },
    { rule: 'the empty tower is lighter', test: (v) => v.Pe >= 0.35 * v.P && v.Pe <= 0.6 * v.P },
    { rule: 'the pressures are 90 to 250 kPa and above 8 kPa', test: (v) => { let r; try { r = ringFooting(v); } catch { return false; } return r.q >= 90 && r.q <= 250 && r.qe >= 8 && v.M >= 0.35 * r.Mm; } },
  ],

  stem: 'A water tower stands on a ring footing with an outside diameter of {Do} m and an inside diameter of {Di} m. The load on the soil, with the footing, is {P} kN when the tank is full and {Pe} kN when it is empty. It acts at the center of the ring. Wind adds an overturning moment of {M} kN·m at the base, which is taken as the same in both cases. The footing is rigid, and the soil pressure varies along a straight line.',

  figure: figRingFooting,
  model: ringFooting,
  live: null,

  items: [
    {
      ask: 'Determine the largest soil pressure when the tank is full.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noMoment', value: (v, r) => v.P / r.A },
        { name: 'solidDisk', value: (v, r) => (4 * v.P) / (Math.PI * v.Do ** 2) + (32 * v.M) / (Math.PI * v.Do ** 3) },
        { name: 'momentTwice', value: (v, r) => v.P / r.A + (2 * v.M) / r.S },
        { name: 'smallest', value: (v, r) => v.P / r.A - v.M / r.S },
        { name: 'halfMoment', value: (v, r) => v.P / r.A + v.M / (2 * r.S) },
        { name: 'solidModulus', value: (v, r) => v.P / r.A + (32 * v.M) / (Math.PI * v.Do ** 3) },
        { name: 'emptyLoad', value: (v, r) => v.Pe / r.A + v.M / r.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.02 * r.q,
    },
    {
      ask: 'Determine the smallest soil pressure when the tank is empty.',
      pick: 'qe', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noMoment', value: (v, r) => v.Pe / r.A },
        { name: 'halfMoment', value: (v, r) => v.Pe / r.A - v.M / (2 * r.S) },
        { name: 'solidDisk', value: (v, r) => (4 * v.Pe) / (Math.PI * v.Do ** 2) - (32 * v.M) / (Math.PI * v.Do ** 3) },
        { name: 'solidModulus', value: (v, r) => v.Pe / r.A - (32 * v.M) / (Math.PI * v.Do ** 3) },
        { name: 'fullLoad', value: (v, r) => v.P / r.A - v.M / r.S },
        { name: 'largest', value: (v, r) => v.Pe / r.A + v.M / r.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.qe) >= 0.03 * r.qe,
    },
    {
      ask: 'What moment would just start to lift one edge of the footing when the tank is empty?',
      pick: 'Mm', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'solidDisk', value: (v, r) => (v.Pe * v.Do) / 8 },
        { name: 'rectangle', value: (v, r) => (v.Pe * v.Do) / 6 },
        { name: 'fullLoad', value: (v, r) => (v.P * r.S) / r.A },
        { name: 'tippingOver', value: (v, r) => (v.Pe * v.Do) / 2 },
        { name: 'innerCore', value: (v, r) => (v.Pe * v.Di) / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mm) >= 0.03 * r.Mm,
    },
  ],

  solution: (v, r) => [
    `A = π(${v.Do}² − ${v.Di}²)/4 = ${g(r.A)} m². S = π(${v.Do}⁴ − ${v.Di}⁴)/[32(${v.Do})] = ${g(r.S)} m³. q = ${v.P}/${g(r.A)} + ${v.M}/${g(r.S)} = ${g(v.P / r.A)} + ${g(v.M / r.S)} = ${say(r.q)} kPa.`,
    `q = ${v.Pe}/${g(r.A)} − ${g(v.M / r.S)} = ${g(v.Pe / r.A)} − ${g(v.M / r.S)} = ${say(r.qe)} kPa. It is positive, so the whole ring still presses on the soil.`,
    `The edge starts to lift when M/S = P/A: M = ${v.Pe}(${g(r.S)})/${g(r.A)} = ${say(r.Mm)} kN·m. The load may be D<sub>o</sub>(1 + D<sub>i</sub>²/D<sub>o</sub>²)/8 = ${g(r.Mm / v.Pe)} m off center, more than the D<sub>o</sub>/8 = ${g(v.Do / 8)} m of a solid round footing.`,
  ],

  refs: ['Foundation design: pressure below a ring, core of a section'],

  // Hand-solved: A = 16 pi = 50.265, S = 27.2 pi = 85.451; 119.366 + 23.405; 59.683 - 23.405; 3000(1.7) = 5100.
  reference_instance: { vars: { Do: 10, Di: 6, P: 6000, Pe: 3000, M: 2000 }, answers: ['143', '36.3', '5100'] },

  status: 'verified',
  bank_version: null,
};
