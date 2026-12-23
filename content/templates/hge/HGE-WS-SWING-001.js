// HGE-WS-SWING-001 — storage between a steady pump and a day and night use of water.
// Situation. Original scenario and wording (ROADMAP §3).
import { dayNightTank } from '../../../js/models/dayNightTank.js';
import { figDayNight } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-SWING-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.storage-fire-flow',
  archetype: 'Storage between a steady pump and a day and night use of water',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q1: { min: 40, max: 120, step: 5, unit: 'L/s' },
    Q2: { min: 10, max: 50, step: 5, unit: 'L/s' },
    t: { min: 12, max: 17, step: 1, unit: 'h' },
  },
  constraints: [
    { rule: 'the night use is 20 to 55% of the day use', test: (v) => v.Q2 >= 0.2 * v.Q1 && v.Q2 <= 0.55 * v.Q1 },
    { rule: 'the two storages differ', test: (v) => { let r; try { r = dayNightTank(v); } catch { return false; } return Math.abs(r.S - r.Sd) >= 0.04 * r.S; } },
  ],

  stem: 'A town uses {Q1} L/s of water for {t} hours in the daytime and {Q2} L/s for the rest of the 24 hours. A pump supplies all of this water. A tank between the pump and the town takes the water that is not needed and gives it back when the use is larger than the supply. The same pattern repeats every day.',

  figure: figDayNight,
  model: dayNightTank,
  live: null,

  items: [
    {
      ask: 'The pump runs at one rate for all 24 hours. Determine this rate.',
      pick: 'Qp', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'averagedRates', value: (v, r) => (v.Q1 + v.Q2) / 2 },
        { name: 'switchedHours', value: (v, r) => (v.Q1 * (24 - v.t) + v.Q2 * v.t) / 24 },
        { name: 'leftOutNight', value: (v, r) => (v.Q1 * v.t) / 24 },
        { name: 'gaveDifference', value: (v, r) => v.Q1 - v.Q2 },
        { name: 'usedDayRate', value: (v, r) => v.Q1 },
      ],
    },
    {
      ask: 'Determine the storage that the tank needs for this way of pumping.',
      pick: 'S', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedNightHours', value: (v, r) => 3.6 * (v.Q1 - r.Qp) * (24 - v.t) },
        { name: 'usedDayHoursForFilling', value: (v, r) => 3.6 * (r.Qp - v.Q2) * v.t },
        { name: 'leftOutPumping', value: (v, r) => 3.6 * (v.Q1 - v.Q2) * v.t },
        { name: 'averagedRates', value: (v, r) => 1.8 * (v.Q1 - v.Q2) * v.t },
        { name: 'addedBothPeriods', value: (v, r) => 2 * r.S },
        { name: 'tookHalf', value: (v, r) => r.S / 2 },
        { name: 'storedNightUse', value: (v, r) => r.Sd },
        { name: 'usedDifferenceAtNight', value: (v, r) => 3.6 * (v.Q1 - v.Q2) * (24 - v.t) },
      ],
    },
    {
      ask: 'The pump may instead run only in these {t} daytime hours, at a larger steady rate, so that the neighbors are not disturbed at night. Determine the storage that the tank then needs.',
      pick: 'Sd', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedSteadyPumping', value: (v, r) => r.S },
        { name: 'usedDayHours', value: (v, r) => 3.6 * v.Q2 * v.t },
        { name: 'storedWholeDay', value: (v, r) => r.total },
        { name: 'usedPumpRate', value: (v, r) => 3.6 * r.Qp * (24 - v.t) },
        { name: 'addedStorages', value: (v, r) => r.S + r.Sd },
        { name: 'tookDayUse', value: (v, r) => 3.6 * v.Q1 * (24 - v.t) },
      ],
    },
  ],

  solution: (v, r) => [
    `Over 24 hours the pump gives what the town uses: [${v.Q1}(${v.t}) + ${v.Q2}(${24 - v.t})]/24 = ${say(r.Qp)} L/s.`,
    `By day the town uses ${v.Q1} − ${g(r.Qp)} = ${g(v.Q1 - r.Qp)} L/s more than the pump gives. In ${v.t} hours the tank supplies ${g(v.Q1 - r.Qp)}(${v.t})(3600)/1000 = ${say(r.S)} m³.`,
    `Check at night: ${g(r.Qp - v.Q2)}(${24 - v.t})(3.6) = ${g(r.S)} m³ flows into the tank.`,
    `With pumping only by day, the pump runs at ${g(r.Qp)}(24)/${v.t} = ${g(r.Qd)} L/s. The tank alone supplies the night: ${v.Q2}(${24 - v.t})(3600)/1000 = ${say(r.Sd)} m³.`,
  ],

  refs: ['Equalizing storage from the balance of supply and use'],

  // Hand-solved: 1090/24 = 45.42; 14.583(14)(3.6) = 735; 25(10)(3.6) = 900.
  reference_instance: { vars: { Q1: 60, Q2: 25, t: 14 }, answers: ['45.4', '735', '900'] },

  status: 'verified',
  bank_version: null,
};
