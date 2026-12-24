// HGE-WS-TOWNPUMP-001 — water for a town with leaking pipes: daily production, flow of the pump, least pipe diameter.
// Situation. Original scenario and wording (ROADMAP §3).
import { townPump } from '../../../js/models/townPump.js';
import { figTownPump } from '../../../js/figures/jetsAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-TOWNPUMP-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.demand-forecast',
  archetype: 'Water for a town with leaking pipes: daily production, flow of the pump, least pipe diameter',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    N: { min: 3000, max: 12000, step: 500, unit: 'people' },
    q: { min: 110, max: 160, step: 5, unit: 'L/day' },
    p: { min: 15, max: 35, step: 1, unit: '%' },
    h: { min: 8, max: 18, step: 1, unit: 'h' },
    v: { min: 0.9, max: 1.5, step: 0.1, unit: 'm/s' },
  },
  constraints: [
  ],

  stem: 'A town of {N} people uses {q} liters of water a day for each person. Of all the water that is pumped, {p}% leaks away before it reaches the houses. The pump runs {h} hours a day at a steady flow and fills a tank on a hill. The water in the pipe from the pump should not move faster than {v} m/s.',

  figure: figTownPump,
  model: townPump,
  live: null,

  items: [
    {
      ask: 'How much water must the pump deliver each day?',
      pick: 'Q', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutLoss', value: (v, r) => (v.N * v.q) / 1000 },
        { name: 'lossAdded', value: (v, r) => ((v.N * v.q) / 1000) * (1 + v.p / 100) },
        { name: 'lossTaken', value: (v, r) => ((v.N * v.q) / 1000) * (1 - v.p / 100) },
        { name: 'lossOnly', value: (v, r) => r.Q - (v.N * v.q) / 1000 },
        { name: 'lossTwice', value: (v, r) => (v.N * v.q) / 1000 / (1 - v.p / 50) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.02 * r.Q,
    },
    {
      ask: 'What flow must the pump give while it runs?',
      pick: 's', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'wholeDay', value: (v, r) => (1000 * r.Q) / 86400 },
        { name: 'leftOutLoss', value: (v, r) => (v.N * v.q) / (3600 * v.h) },
        { name: 'restOfDay', value: (v, r) => (1000 * r.Q) / (3600 * (24 - v.h)) },
        { name: 'halfOnly', value: (v, r) => r.s / 2 },
        { name: 'perMinute', value: (v, r) => (1000 * r.Q) / (60 * v.h) / 30 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.02 * r.s,
    },
    {
      ask: 'What is the smallest inside diameter of this pipe?',
      pick: 'D', unit: 'mm', sig: 3,
      distractors: [
        { name: 'radius', value: (v, r) => r.D / 2 },
        { name: 'squarePipe', value: (v, r) => 1000 * Math.sqrt(r.s / 1000 / v.v) },
        { name: 'wholeDay', value: (v, r) => r.D * Math.sqrt(v.h / 24) },
        { name: 'leftOutPi', value: (v, r) => 2000 * Math.sqrt(r.s / 1000 / v.v) },
        { name: 'speedOfOne', value: (v, r) => 1000 * Math.sqrt((4 * r.s) / 1000 / Math.PI) * 1.2 },
        { name: 'leftOutLoss', value: (v, r) => r.D * Math.sqrt(1 - v.p / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.02 * r.D,
    },
  ],

  solution: (v, r) => [
    `The houses use ${v.N}(${v.q})/1000 = ${g((v.N * v.q) / 1000)} m³ a day. This is only ${100 - v.p}% of what is pumped: ${g((v.N * v.q) / 1000)}/${g(1 - v.p / 100)} = ${say(r.Q)} m³ a day.`,
    `${g(1000 * r.Q)} L in ${v.h}(3600) s: ${say(r.s)} L/s.`,
    `A = Q/v = ${g(r.s / 1000)}/${v.v} = ${g(r.s / 1000 / v.v)} m². D = √(4A/π) = ${say(r.D)} mm. The next larger pipe that is sold is used. If the leaks were repaired, the same pump could serve about ${Math.round((100 * v.p) / (100 - v.p))}% more people.`,
  ],

  refs: ['Water supply: demand, losses, pumping mains'],

  // Hand-solved: 900; 25; 178.
  reference_instance: { vars: { N: 6000, q: 120, p: 20, h: 10, v: 1 }, answers: ['900', '25.0', '178'] },

  status: 'verified',
  bank_version: null,
};
