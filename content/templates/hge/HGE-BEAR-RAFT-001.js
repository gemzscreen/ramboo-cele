// HGE-BEAR-RAFT-001 — raft deep in clay: net pressure, depth for full balance, safety factor.
// Situation. Original scenario and wording (ROADMAP §3).
import { compensatedRaft } from '../../../js/models/compensatedRaft.js';
import { figFloatingRaft } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-RAFT-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.shallow-foundations',
  archetype: 'Raft deep in clay: net pressure, depth for full balance, safety factor',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 30000, max: 90000, step: 2000, unit: 'kN' },
    B: { min: 12, max: 20, step: 1, unit: 'm' },
    L: { min: 18, max: 34, step: 2, unit: 'm' },
    D: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    y: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    c: { min: 20, max: 60, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the raft is longer than wide', test: (v) => v.L >= v.B + 2 },
    { rule: 'the net pressure is at least 25 kPa', test: (v) => { let r; try { r = compensatedRaft(v); } catch { return false; } return r.qn >= 25; } },
    { rule: 'the safety factor is 2 to 6', test: (v) => { let r; try { r = compensatedRaft(v); } catch { return false; } return r.FS >= 2 && r.FS <= 6; } },
  ],

  stem: 'A building weighs {Q:comma} kN with its raft. The raft is {B} m wide and {L} m long, and its base is {D} m below the ground in saturated clay. The clay has a unit weight of {y} kN/m³ and an undrained shear strength of {c} kPa. The water table is below the raft. For the net bearing capacity use c<sub>u</sub>N<sub>c</sub> with N<sub>c</sub> = 5.14(1 + 0.2D/B)(1 + 0.2B/L).',

  figure: figFloatingRaft,
  model: compensatedRaft,
  live: null,

  items: [
    {
      ask: 'Determine the net pressure of the raft on the clay.',
      pick: 'qn', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveTotalPressure', value: (v, r) => r.q },
        { name: 'addedSoil', value: (v, r) => r.q + v.y * v.D },
        { name: 'usedBuoyantWeight', value: (v, r) => r.q - (v.y - 9.81) * v.D },
        { name: 'usedWaterWeight', value: (v, r) => r.q - 9.81 * v.D },
        { name: 'tookOutHalf', value: (v, r) => r.q - (v.y * v.D) / 2 },
        { name: 'addedWaterToSoil', value: (v, r) => r.q - (v.y + 9.81) * v.D },
        { name: 'tookOutTwice', value: (v, r) => r.q - 2 * v.y * v.D },
      ],
      valid: (x) => x > 5,
    },
    {
      ask: 'At what depth would the soil taken out balance the whole building?',
      pick: 'D0', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveDepthMissing', value: (v, r) => r.D0 - v.D },
        { name: 'addedDepth', value: (v, r) => r.D0 + v.D },
        { name: 'usedWaterWeight', value: (v, r) => r.q / 9.81 },
        { name: 'usedBuoyantWeight', value: (v, r) => r.q / (v.y - 9.81) },
        { name: 'usedSaturatedPlusWater', value: (v, r) => r.q / (v.y + 9.81) },
      ],
    },
    {
      ask: 'Determine the factor of safety against a bearing failure, from the net pressure.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'usedTotalPressure', value: (v, r) => (v.c * r.Nc) / r.q },
        { name: 'leftOutFactors', value: (v, r) => (5.14 * v.c) / r.qn },
        { name: 'addedOverburden', value: (v, r) => (v.c * r.Nc + v.y * v.D) / r.qn },
        { name: 'leftOutDepthFactor', value: (v, r) => (5.14 * v.c * (1 + (0.2 * v.B) / v.L)) / r.qn },
        { name: 'usedNine', value: (v, r) => (9 * v.c) / r.qn },
      ],
    },
  ],

  solution: (v, r) => [
    `Pressure at the base: ${v.Q}/[${v.B}(${v.L})] = ${g(r.q)} kPa. The soil taken out gave ${v.y}(${v.D}) = ${g(v.y * v.D)} kPa.`,
    `Net pressure: ${g(r.q)} − ${g(v.y * v.D)} = ${say(r.qn)} kPa.`,
    `Full balance: ${v.y}D = ${g(r.q)}, so D = ${say(r.D0)} m.`,
    `N<sub>c</sub> = 5.14[1 + 0.2(${v.D})/${v.B}][1 + 0.2(${v.B})/${v.L}] = ${g(r.Nc)}.`,
    `FS = ${v.c}(${g(r.Nc)})/${g(r.qn)} = ${say(r.FS)}. A deeper raft raises it, because the net pressure falls.`,
  ],

  refs: ['Foundation engineering: compensated rafts, N<sub>c</sub> for clay after Skempton, with 5.14 in place of 5'],

  // Hand-solved: 120 − 72 = 48; 120/18 = 6.67; 30(6.226)/48 = 3.89.
  reference_instance: { vars: { Q: 36000, B: 15, L: 20, D: 4, y: 18, c: 30 }, answers: ['48.0', '6.67', '3.89'] },

  status: 'verified',
  bank_version: null,
};
