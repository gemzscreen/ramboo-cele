// PSAD-FTG-ROUND-001 — round footing of a mast: largest pressure, least diameter with full contact, safety against overturning.
// Situation. Original scenario and wording (ROADMAP §3).
import { roundBase } from '../../../js/models/roundBase.js';
import { figRoundBase } from '../../../js/figures/propsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-ROUND-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.eccentric-loading',
  archetype: 'Round footing of a mast: largest pressure, least diameter with full contact, safety against overturning',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 4, max: 8, step: 0.2, unit: 'm' },
    z: { min: 6, max: 12, step: 0.5, unit: 'm' },
    P: { min: 400, max: 2400, step: 50, unit: 'kN' },
    H: { min: 10, max: 80, step: 2, unit: 'kN' },
  },
  constraints: [
    { rule: 'the whole footing presses on the soil', test: (v) => { let r; try { r = roundBase(v); } catch { return false; } return r.Dm >= 0.4 * v.D && r.Dm <= 0.88 * v.D; } },
    { rule: 'the largest pressure is 50 to 180 kPa', test: (v) => { let r; try { r = roundBase(v); } catch { return false; } return r.q >= 50 && r.q <= 180; } },
  ],

  stem: 'A mast stands on a round concrete footing with a diameter of {D} m. The mast, the footing and the soil above it weigh {P} kN in all. The wind pushes with {H} kN at a height of {z} m above the underside of the footing. Neglect the soil at the sides of the footing.',

  figure: figRoundBase,
  model: roundBase,
  live: null,

  items: [
    {
      ask: 'Determine the largest pressure under the footing.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'squareFactor', value: (v, r) => r.p * (1 + (6 * r.e) / v.D) },
        { name: 'uniform', value: (v, r) => r.p },
        { name: 'leastPressure', value: (v, r) => r.q2 },
        { name: 'likeSquare', value: (v, r) => (v.P / v.D ** 2) * (1 + (6 * r.e) / v.D) },
        { name: 'momentTwice', value: (v, r) => r.p * (1 + (16 * r.e) / v.D) },
        { name: 'momentOnly', value: (v, r) => r.q - r.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'What is the smallest diameter for which the whole underside stays pressed on the soil, with the same loads?',
      pick: 'Dm', unit: 'm', sig: 3,
      distractors: [
        { name: 'squareFactor', value: (v, r) => 6 * r.e },
        { name: 'halfKern', value: (v, r) => 4 * r.e },
        { name: 'twiceE', value: (v, r) => 2 * r.e },
        { name: 'twelve', value: (v, r) => 12 * r.e },
        { name: 'tenE', value: (v, r) => 10 * r.e },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Dm) >= 0.03 * r.Dm,
    },
    {
      ask: 'Determine the safety of the footing against overturning about its edge.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'wholeDiameter', value: (v, r) => 2 * r.F },
        { name: 'kernRatio', value: (v, r) => v.D / r.Dm },
        { name: 'forcesOnly', value: (v, r) => v.P / v.H / 10 },
        { name: 'quarter', value: (v, r) => r.F / 2 },
        { name: 'threeEighths', value: (v, r) => 0.75 * r.F },
        { name: 'plusOne', value: (v, r) => r.F + 1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `M = ${v.H}(${v.z}) = ${g(v.H * v.z)} kN·m. P/A = 4(${v.P})/[π(${v.D})²] = ${g(r.p)} kPa. M/S = 32(${g(v.H * v.z)})/[π(${v.D})³] = ${g(r.q - r.p)} kPa. Largest: ${say(r.q)} kPa.`,
    `The least pressure is zero when P/A = M/S. For a circle this gives e = D/8. Here e = M/P = ${g(r.e)} m, so D = 8(${g(r.e)}) = ${say(r.Dm)} m. A square footing would need only 6e, but a mast can be pushed from any side, and across its corners a square does worse.`,
    `The weight holds with ${v.P}(${g(v.D / 2)}) = ${g((v.P * v.D) / 2)} kN·m. Safety: ${g((v.P * v.D) / 2)}/${g(v.H * v.z)} = ${say(r.F)}. When the whole footing is in contact, this value is always at least 4.`,
  ],

  refs: ['Foundations: eccentric load on a circular footing'],

  // Hand-solved: 95.5; 2; 8.
  reference_instance: { vars: { D: 4, z: 10, P: 800, H: 30 }, answers: ['111', '3.00', '5.33'] },

  status: 'verified',
  bank_version: null,
};
