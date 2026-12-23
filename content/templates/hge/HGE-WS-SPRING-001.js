// HGE-WS-SPRING-001 — spring for a village: people it can serve, years until then, storage for busy hours.
// Situation. Original scenario and wording (ROADMAP §3).
import { springSource } from '../../../js/models/springSource.js';
import { figSpringSource } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-SPRING-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.sources-yield',
  archetype: 'Spring for a village: people it can serve, years until then, storage for busy hours',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 2, max: 8, step: 0.5, unit: 'L/s' },
    q: { min: 80, max: 150, step: 10, unit: 'L' },
    km: { min: 1.2, max: 1.5, step: 0.05, unit: '' },
    P0: { min: 500, max: 3500, step: 100, unit: '' },
    r: { min: 1, max: 3, step: 0.25, unit: '%' },
    kp: { min: 1.8, max: 2.5, step: 0.1, unit: '' },
    th: { min: 2, max: 5, step: 0.5, unit: 'h' },
  },
  constraints: [
    { rule: 'the spring is enough for 8 to 35 years', test: (v) => { let r; try { r = springSource(v); } catch { return false; } return r.n >= 8 && r.n <= 35; } },
  ],

  stem: 'A spring gives a steady {Q} L/s all year, and it is the only source of water of a village. The village has {P0:comma} people now, and the number grows by {r}% a year, compounded. The mean use is {q} liters for each person in a day. On the day of largest use, the village takes {km} times the mean, and during {th} busy hours in a row it uses {kp} times the mean of that same day.',

  figure: figSpringSource,
  model: springSource,
  live: null,

  items: [
    {
      ask: 'How many people can the spring serve on the day of largest use?',
      pick: 'N', unit: 'persons', sig: 3,
      distractors: [
        { name: 'leftOutFactor', value: (v, r) => r.N * v.km },
        { name: 'usedFactorTwice', value: (v, r) => r.N / v.km },
        { name: 'usedPeakHour', value: (v, r) => (r.N * v.km) / v.kp },
        { name: 'multipliedByFactor', value: (v, r) => r.N * v.km ** 2 },
        { name: 'usedBothFactors', value: (v, r) => r.N / v.kp },
      ],
    },
    {
      ask: 'After how many years will the spring no longer be enough on that day?',
      pick: 'n', unit: 'years', sig: 3,
      distractors: [
        { name: 'usedStraightGrowth', value: (v, r) => (100 * (r.N / v.P0 - 1)) / v.r },
        { name: 'usedMeanDay', value: (v, r) => Math.log((r.N * v.km) / v.P0) / Math.log(1 + v.r / 100) },
        { name: 'usedLossOnFinal', value: (v, r) => (100 * (1 - v.P0 / r.N)) / v.r },
        { name: 'usedFactorTwice', value: (v, r) => Math.log(r.N / v.km / v.P0) / Math.log(1 + v.r / 100) },
        { name: 'usedDoublingTime', value: (v, r) => 72 / v.r },
      ],
      valid: (x) => x > 2,
    },
    {
      ask: 'At that time, how much water must a tank hold at the start of the busy hours?',
      pick: 'S', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutSpring', value: (v, r) => (r.S * v.kp) / (v.kp - 1) },
        { name: 'gaveSpringFlow', value: (v, r) => r.S / (v.kp - 1) },
        { name: 'usedDayFactorAlso', value: (v, r) => ((v.km * v.kp - 1) * r.S) / (v.kp - 1) },
        { name: 'tookHalf', value: (v, r) => r.S / 2 },
        { name: 'usedMeanDay', value: (v, r) => r.S / v.km },
      ],
    },
  ],

  solution: (v, r) => [
    `Water in a day: 86,400(${v.Q}) = ${g(86400 * v.Q)} L. Use of one person on the largest day: ${v.km}(${v.q}) = ${g(v.km * v.q)} L.`,
    `People served: ${g(86400 * v.Q)}/${g(v.km * v.q)} = ${say(r.N)}.`,
    `${v.P0}(1 + ${v.r}/100)ⁿ = ${g(r.N)}, so n = ln(${g(r.N / v.P0)})/ln(${g(1 + v.r / 100)}) = ${say(r.n)} years.`,
    `At that time the mean use of the day equals the spring, ${v.Q} L/s. In the busy hours the village takes ${g(v.kp * v.Q)} L/s.`,
    `The tank gives the rest: (${v.kp} − 1)(${v.Q})(3.6)(${v.th}) = ${say(r.S)} m³.`,
  ],

  refs: ['Water supply engineering: source capacity, geometric growth, storage for peak use'],

  // Hand-solved: 259200/144 = 1800; ln 1.5/ln 1.02 = 20.5; 1(3)(3.6)(4) = 43.2.
  reference_instance: { vars: { Q: 3, q: 120, km: 1.2, P0: 1200, r: 2, kp: 2, th: 4 }, answers: ['1800', '20.5', '43.2'] },

  status: 'verified',
  bank_version: null,
};
