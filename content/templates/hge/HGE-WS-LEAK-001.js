// HGE-WS-LEAK-001 — water for a housing area with losses: production, pump flow, power.
// Situation. Original scenario and wording (ROADMAP §3).
import { leakySystem } from '../../../js/models/leakySystem.js';
import { figLeakySystem } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-LEAK-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.demand-forecast',
  archetype: 'Water for a housing area with losses: production, pump flow, power',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 400, max: 2000, step: 100, unit: 'houses' },
    p: { min: 4, max: 6, step: 1, unit: 'people' },
    q: { min: 120, max: 200, step: 10, unit: 'L' },
    w: { min: 12, max: 35, step: 1, unit: '%' },
    kd: { min: 1.2, max: 1.4, step: 0.05, unit: '' },
    t: { min: 12, max: 20, step: 1, unit: 'h' },
    H: { min: 25, max: 60, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the pump runs at 5 to 60 L/s', test: (v) => { let r; try { r = leakySystem(v); } catch { return false; } return r.Q >= 5 && r.Q <= 60; } },
  ],

  stem: 'A deep well supplies a housing area of {n} houses with {p} people in each. A person uses {q} L of water a day on the average. Leaks and other losses take {w}% of all the water that is produced. On the day of the largest use, the production must be {kd} times that of an average day. The pump runs {t} hours on that day, at a total head of {H} m. Water weighs 9.81 kN/m³.',

  figure: figLeakySystem,
  model: leakySystem,
  live: null,

  items: [
    {
      ask: 'Determine the water that must be produced on an average day.',
      pick: 'avg', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutLosses', value: (v, r) => r.use },
        { name: 'addedLossesToUse', value: (v, r) => r.use * (1 + v.w / 100) },
        { name: 'subtractedLosses', value: (v, r) => r.use * (1 - v.w / 100) },
        { name: 'gaveLargestDay', value: (v, r) => r.day },
        { name: 'countedLossesTwice', value: (v, r) => r.use / (1 - v.w / 100) ** 2 },
      ],
    },
    {
      ask: 'Determine the flow of the pump on the day of the largest use.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedAverageDay', value: (v, r) => r.avg / (3.6 * v.t) },
        { name: 'pumpedAllDay', value: (v, r) => r.day / 86.4 },
        { name: 'leftOutLosses', value: (v, r) => (v.kd * r.use) / (3.6 * v.t) },
        { name: 'addedLossesToUse', value: (v, r) => (v.kd * r.use * (1 + v.w / 100)) / (3.6 * v.t) },
        { name: 'leftOutLargestDayAndHours', value: (v, r) => r.avg / 86.4 },
        { name: 'countedLossesTwice', value: (v, r) => r.Q / (1 - v.w / 100) },
        { name: 'countedLargestDayTwice', value: (v, r) => v.kd * r.Q },
        { name: 'usedHoursOfRest', value: (v, r) => r.day / (3.6 * (24 - v.t)) },
      ],
    },
    {
      ask: 'Determine the power that the pump gives to the water.',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'usedAverageDay', value: (v, r) => r.P / v.kd },
        { name: 'leftOutLosses', value: (v, r) => r.P * (1 - v.w / 100) },
        { name: 'gaveHorsepower', value: (v, r) => r.P / 0.746 },
        { name: 'pumpedAllDay', value: (v, r) => (r.P * v.t) / 24 },
        { name: 'addedLosses', value: (v, r) => r.P / (1 - v.w / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `Use: ${v.n}(${v.p})(${v.q})/1000 = ${g(r.use)} m³ a day.`,
    `The losses are a share of the production, so the use is ${100 - v.w}% of it: ${g(r.use)}/${g(1 - v.w / 100)} = ${say(r.avg)} m³.`,
    `Largest day: ${v.kd}(${g(r.avg)}) = ${g(r.day)} m³. In ${v.t} hours: ${g(r.day)}(1000)/[${v.t}(3600)] = ${say(r.Q)} L/s.`,
    `P = γQH = 9.81(${g(r.Q / 1000)})(${v.H}) = ${say(r.P)} kW.`,
  ],

  refs: ['Water demand, non-revenue water and pumping'],

  // Hand-solved: 600/0.76 = 789.5; 1026.3/57.6 = 17.82; 9.81(0.017818)(40) = 6.99.
  reference_instance: { vars: { n: 800, p: 5, q: 150, w: 24, kd: 1.3, t: 16, H: 40 }, answers: ['789', '17.8', '6.99'] },

  status: 'verified',
  bank_version: null,
};
