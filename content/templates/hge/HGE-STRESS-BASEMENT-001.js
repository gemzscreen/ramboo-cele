// HGE-STRESS-BASEMENT-001 — building on a raft in a basement: net pressure, stress increase below, basement that balances the load.
// Situation. Original scenario and wording (ROADMAP §3).
import { basementRaft } from '../../../js/models/basementRaft.js';
import { figBasementRaft } from '../../../js/figures/sealsAndCanals.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-BASEMENT-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Building on a raft in a basement: net pressure, stress increase below, basement that balances the load',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 20000, max: 48000, step: 1000, unit: 'kN' },
    B: { min: 10, max: 16, step: 1, unit: 'm' },
    L: { min: 16, max: 24, step: 1, unit: 'm' },
    D: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    G: { min: 16.5, max: 19.5, step: 0.5, unit: 'kN/m³' },
    z: { min: 4, max: 10, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the net pressure is 25 to 120 kPa', test: (v) => { let r; try { r = basementRaft(v); } catch { return false; } return r.net >= 25 && r.net <= 120 && r.net <= 0.8 * r.q; } },
  ],

  stem: 'A building with a total load of {Q} kN, its raft and basement included, stands on a raft {B} m wide and {L} m long. The bottom of the raft is {D} m below the ground. The soil has a unit weight of {G} kN/m³ and the water table is deep.',

  figure: figBasementRaft,
  model: basementRaft,
  live: null,

  items: [
    {
      ask: 'Determine the net pressure that the building adds at the bottom of the raft.',
      pick: 'net', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutSoil', value: (v, r) => r.q },
        { name: 'addedSoil', value: (v, r) => r.q + v.G * v.D },
        { name: 'gaveSoil', value: (v, r) => v.G * v.D },
        { name: 'usedHalfOfSoil', value: (v, r) => r.q - (v.G * v.D) / 2 },
        { name: 'usedBuoyantSoil', value: (v, r) => r.q - (v.G - 9.81) * v.D },
        { name: 'halvedIt', value: (v, r) => r.net / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.net) >= 0.05 * Math.abs(r.net),
    },
    {
      ask: 'Determine the increase of vertical stress {z} m below the raft due to the net pressure. Spread it at 2 vertical to 1 horizontal.',
      pick: 's', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedWholePressure', value: (v, r) => (r.q * v.B * v.L) / ((v.B + v.z) * (v.L + v.z)) },
        { name: 'spreadOneWay', value: (v, r) => (r.net * v.B) / (v.B + v.z) },
        { name: 'spreadTwice', value: (v, r) => (r.net * v.B * v.L) / ((v.B + 2 * v.z) * (v.L + 2 * v.z)) },
        { name: 'spreadHalf', value: (v, r) => (r.net * v.B * v.L) / ((v.B + v.z / 2) * (v.L + v.z / 2)) },
        { name: 'gaveNet', value: (v, r) => r.net },
        { name: 'measuredFromGround', value: (v, r) => (r.net * v.B * v.L) / ((v.B + v.z + v.D) * (v.L + v.z + v.D)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s),
    },
    {
      ask: 'How deep must the bottom of the raft lie so that the building adds no net pressure? Take the total load as unchanged.',
      pick: 'D0', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveMissingDepth', value: (v, r) => r.D0 - v.D },
        { name: 'usedBuoyantSoil', value: (v, r) => r.q / (v.G - 9.81) },
        { name: 'addedDepth', value: (v, r) => r.D0 + v.D },
        { name: 'usedWater', value: (v, r) => r.q / 9.81 },
        { name: 'usedConcrete', value: (v, r) => r.q / 24 },
        { name: 'halvedIt', value: (v, r) => r.D0 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D0) >= 0.05 * Math.abs(r.D0),
    },
  ],

  solution: (v, r) => [
    `Pressure of the building: ${v.Q}/(${v.B} × ${v.L}) = ${g(r.q)} kPa. The soil dug out pressed with ${v.G}(${v.D}) = ${g(v.G * v.D)} kPa. Net pressure: ${g(r.q)} − ${g(v.G * v.D)} = ${say(r.net)} kPa.`,
    `At ${v.z} m the load covers (${v.B} + ${v.z})(${v.L} + ${v.z}) m²: ${g(r.net)}(${v.B})(${v.L})/[(${v.B + v.z})(${v.L + v.z})] = ${say(r.s)} kPa.`,
    `No net pressure: γD = ${g(r.q)}, so D = ${g(r.q)}/${v.G} = ${say(r.D0)} m. Such a floating foundation settles little, because the soil below hardly feels a change.`,
  ],

  refs: ['Soil mechanics: net foundation pressure, 2:1 method, compensated foundations'],

  // Hand-solved: 125 - 54 = 71; 35.5; 6.94.
  reference_instance: { vars: { Q: 27000, B: 12, L: 18, D: 3, G: 18, z: 6 }, answers: ['71.0', '35.5', '6.94'] },

  status: 'verified',
  bank_version: null,
};
