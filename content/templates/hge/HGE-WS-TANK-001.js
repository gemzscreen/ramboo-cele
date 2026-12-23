// HGE-WS-TANK-001 — town water tank: storage for the daily swings, fire reserve, diameter.
// Situation. Original scenario and wording (ROADMAP §3).
import { storageTank } from '../../../js/models/storageTank.js';
import { figTownTank } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-TANK-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.storage-fire-flow',
  archetype: 'Town water tank: storage for the daily swings, fire reserve, diameter',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    pop: { min: 6000, max: 30000, step: 1000, unit: 'people' },
    use: { min: 150, max: 250, step: 10, unit: 'L/day' },
    Qf: { min: 25, max: 80, step: 5, unit: 'L/s' },
    tf: { min: 2, max: 5, step: 1, unit: 'h' },
    h: { min: 4, max: 8, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'each part of the storage is at least 25% of the total', test: (v) => { const r = storageTank(v); return Math.min(r.swing, r.fire) >= 0.25 * r.total; } },
    { rule: 'the two parts differ by 8% or more', test: (v) => { const r = storageTank(v); return Math.abs(r.swing / r.fire - 1) >= 0.08; } },
    { rule: 'wider than deep', test: (v) => storageTank(v).D >= v.h },
  ],

  stem: 'A town of {pop:comma} people uses an average of {use} liters of water per person per day. The maximum day is 1.3 times the average day. A cylindrical tank must store 20% of the maximum-day use for the swings of demand during the day, plus a reserve for a fire flow of {Qf} L/s that lasts {tf} hours. The water in the tank will be {h} m deep.',

  figure: figTownTank,
  model: storageTank,
  live: null,

  items: [
    {
      ask: 'Determine the storage for the daily swings of demand.',
      pick: 'swing', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedAverageDay', value: (v, r) => 0.2 * r.avg },
        { name: 'usedWholeMaximumDay', value: (v, r) => 1.3 * r.avg },
        { name: 'dividedByPeakFactor', value: (v, r) => (0.2 * r.avg) / 1.3 },
        { name: 'leftOutPercentage', value: (v, r) => r.avg },
        { name: 'usedThirtyPercent', value: (v, r) => 0.3 * r.avg },
      ],
    },
    {
      ask: 'Determine the fire reserve.',
      pick: 'fire', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedMinutes', value: (v, r) => r.fire / 60 },
        { name: 'usedWholeDay', value: (v, r) => 86.4 * v.Qf },
        { name: 'usedOneHour', value: (v, r) => 3.6 * v.Qf },
        { name: 'leftOutHour', value: (v, r) => v.Qf * v.tf },
        { name: 'addedPeakFactor', value: (v, r) => 1.3 * r.fire },
      ],
    },
    {
      ask: 'Determine the inside diameter of the tank.',
      pick: 'D', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutFireReserve', value: (v, r) => Math.sqrt((4 * r.swing) / (Math.PI * v.h)) },
        { name: 'leftOutDailyStorage', value: (v, r) => Math.sqrt((4 * r.fire) / (Math.PI * v.h)) },
        { name: 'gaveRadius', value: (v, r) => r.D / 2 },
        { name: 'usedSquareTank', value: (v, r) => Math.sqrt(r.total / v.h) },
        { name: 'leftOutDepth', value: (v, r) => Math.sqrt((4 * r.total) / Math.PI) },
      ],
    },
  ],

  solution: (v, r) => [
    `Average day: ${v.pop.toLocaleString('en-US')}(${v.use})/1000 = ${g(r.avg)} m³. Maximum day: 1.3(${g(r.avg)}) = ${g(1.3 * r.avg)} m³.`,
    `Storage for the swings: 0.20(${g(1.3 * r.avg)}) = ${say(r.swing)} m³.`,
    `Fire reserve: ${v.Qf}(3600)(${v.tf})/1000 = ${say(r.fire)} m³.`,
    `Total: ${g(r.swing)} + ${g(r.fire)} = ${g(r.total)} m³. From πD²h/4 = ${g(r.total)}, D = √[4(${g(r.total)})/(π × ${v.h})] = ${say(r.D)} m.`,
  ],

  refs: ['Storage of a distribution system: equalizing storage plus fire reserve'],

  // Hand-solved: avg 2400; 0.2(3120) = 624; 50(3)(3.6) = 540; 1164/6 = 194 m²; D = 15.72.
  reference_instance: { vars: { pop: 12000, use: 200, Qf: 50, tf: 3, h: 6 }, answers: ['624', '540', '15.7'] },

  status: 'verified',
  bank_version: null,
};
