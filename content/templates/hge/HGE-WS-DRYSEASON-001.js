// HGE-WS-DRYSEASON-001 — intake dam for three dry months: worst month, storage, days until it is full again.
// Situation. Original scenario and wording (ROADMAP §3).
import { drySeason } from '../../../js/models/drySeason.js';
import { figIntakeDam } from '../../../js/figures/pumpsAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-DRYSEASON-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.sources-yield',
  archetype: 'Intake dam for three dry months: worst month, storage, days until it is full again',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 0.4, max: 1.2, step: 0.05, unit: 'm³/s' },
    e: { min: 0.1, max: 0.2, step: 0.05, unit: 'm³/s' },
    q1: { min: 0.2, max: 0.8, step: 0.05, unit: 'm³/s' },
    q2: { min: 0.1, max: 0.6, step: 0.05, unit: 'm³/s' },
    q3: { min: 0.2, max: 0.8, step: 0.05, unit: 'm³/s' },
    q4: { min: 1.2, max: 3, step: 0.1, unit: 'm³/s' },
  },
  constraints: [
    { rule: 'the river is too small in each month and driest in the second', test: (v) => v.q1 <= v.D + v.e - 0.099 && v.q3 <= v.D + v.e - 0.099 && v.q2 <= Math.min(v.q1, v.q3) - 0.099 },
    { rule: 'it fills again in 15 to 120 days', test: (v) => { let r; try { r = drySeason(v); } catch { return false; } return r.d >= 15 && r.d <= 120; } },
  ],

  stem: 'A town takes {D} m³/s from a river through the whole year. A small dam stores water for the dry season. At least {e} m³/s must always stay in the river below the dam. In three dry months of 30 days each, the river brings {q1}, {q2} and {q3} m³/s. The storage is full at the start of the first of them. Leave out evaporation and seepage.',

  figure: figIntakeDam,
  model: drySeason,
  live: null,

  items: [
    {
      ask: 'How much water must the storage give in the driest month?',
      pick: 'a', unit: 'million m³', sig: 3,
      distractors: [
        { name: 'leftOutRiver', value: (v, r) => 2.592 * (v.D - v.q2) },
        { name: 'wholeDemand', value: (v, r) => 2.592 * r.N },
        { name: 'riverOnly', value: (v, r) => 2.592 * v.q2 },
        { name: 'meanMonth', value: (v, r) => r.S / 3 },
        { name: 'addedRiverShare', value: (v, r) => 2.592 * (r.N - v.q2 + v.e) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'What is the least storage for the three months?',
      pick: 'S', unit: 'million m³', sig: 3,
      distractors: [
        { name: 'leftOutRiver', value: (v, r) => 2.592 * (3 * v.D - v.q1 - v.q2 - v.q3) },
        { name: 'worstThreeTimes', value: (v, r) => 3 * r.a },
        { name: 'firstTwo', value: (v, r) => 2.592 * (2 * r.N - v.q1 - v.q2) },
        { name: 'worstOnly', value: (v, r) => r.a },
        { name: 'wholeDemand', value: (v, r) => 7.776 * r.N },
        { name: 'leftOutFirst', value: (v, r) => 2.592 * (2 * r.N - v.q2 - v.q3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'After the third month this least storage is empty, and the river rises to {q4} m³/s. The town and the river below the dam still take their shares. In how many days is it full again?',
      pick: 'd', unit: 'days', sig: 3,
      distractors: [
        { name: 'leftOutBoth', value: (v, r) => (r.S * 1e6) / (86400 * v.q4) },
        { name: 'leftOutRiver', value: (v, r) => (r.S * 1e6) / (86400 * (v.q4 - v.D)) },
        { name: 'leftOutTown', value: (v, r) => (r.S * 1e6) / (86400 * (v.q4 - v.e)) },
        { name: 'worstMonthOnly', value: (v, r) => (r.a * 1e6) / (86400 * (v.q4 - r.N)) },
        { name: 'likeDrySeason', value: (v, r) => (r.S * 1e6) / (86400 * r.N) },
        { name: 'addedDemand', value: (v, r) => (r.S * 1e6) / (86400 * (v.q4 + r.N)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
  ],

  solution: (v, r) => [
    `The storage and the river together must give ${v.D} + ${v.e} = ${g(r.N)} m³/s. The driest month brings ${v.q2} m³/s, so ${g(r.N - v.q2)} m³/s is missing. One month has 30(86 400) = 2.592 million seconds: ${g(r.N - v.q2)}(2.592) = ${say(r.a)} million m³.`,
    `All months: ${g(r.N - v.q1)} + ${g(r.N - v.q2)} + ${g(r.N - v.q3)} = ${g(3 * r.N - v.q1 - v.q2 - v.q3)} m³/s, times 2.592 = ${say(r.S)} million m³.`,
    `The river now brings ${g(v.q4 - r.N)} m³/s more than is taken. ${g(r.S)} × 10⁶/[86 400(${g(v.q4 - r.N)})] = ${say(r.d)} days. If the next dry season starts before then, the town may run short of water.`,
  ],

  refs: ['Water supply: storage behind an intake dam'],

  // Hand-solved: 0.4(2.592); 0.85(2.592); 25.5/0.8.
  reference_instance: { vars: { D: 0.5, e: 0.1, q1: 0.4, q2: 0.2, q3: 0.35, q4: 1.4 }, answers: ['1.04', '2.20', '31.9'] },

  status: 'verified',
  bank_version: null,
};
