// HGE-WS-FIRE-001 — fire flow of a town: discharge, reserve in the tank, size of the main.
// Situation. Original scenario and wording (ROADMAP §3).
import { fireReserve } from '../../../js/models/fireReserve.js';
import { figFireMain } from '../../../js/figures/chasesAndClay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-FIRE-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.storage-fire-flow',
  archetype: 'Fire flow of a town: discharge, reserve in the tank, size of the main',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    P: { min: 8, max: 100, step: 1, unit: 'thousand people' },
    h: { min: 2, max: 10, step: 1, unit: 'hours' },
    u: { min: 120, max: 250, step: 10, unit: 'L/day' },
  },
  constraints: [
    { rule: 'a larger town plans for a longer fire', test: (v) => v.P < 20 ? v.h <= 5 : v.h >= 4 },
  ],

  stem: 'A town has {P},000 people. The fire flow is estimated as Q = 3.86√P(1 − 0.01√P), in m³ per minute, where P is the population in thousands. The town must be able to supply this flow for {h} hours. The mean use is {u} L per person per day, and on the day of most use it is 1.8 times as much.',

  figure: figFireMain,
  model: fireReserve,
  live: null,

  items: [
    {
      ask: 'Determine the fire flow.',
      pick: 'Q', unit: 'm³/min', sig: 3,
      distractors: [
        { name: 'leftOutSecondTerm', value: (v, r) => 3.86 * Math.sqrt(v.P) },
        { name: 'leftOutRoot', value: (v, r) => 3.86 * v.P * (1 - 0.01 * v.P) },
        { name: 'usedPlusSign', value: (v, r) => 3.86 * Math.sqrt(v.P) * (1 + 0.01 * Math.sqrt(v.P)) },
        { name: 'usedTenthInBrackets', value: (v, r) => 3.86 * Math.sqrt(v.P) * (1 - 0.1 * Math.sqrt(v.P)) },
        { name: 'leftOutFactor', value: (v, r) => Math.sqrt(v.P) * (1 - 0.01 * Math.sqrt(v.P)) },
        { name: 'multipliedByDaysFactor', value: (v, r) => 1.8 * r.Q },
        { name: 'tookHalf', value: (v, r) => r.Q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.05 * Math.abs(r.Q),
    },
    {
      ask: 'How much water must be kept for the fire?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutMinutes', value: (v, r) => r.Q * v.h },
        { name: 'usedOneHour', value: (v, r) => 60 * r.Q },
        { name: 'addedMeanDay', value: (v, r) => r.V + r.day },
        { name: 'usedWholeDay', value: (v, r) => 1440 * r.Q },
        { name: 'tookHalf', value: (v, r) => r.V / 2 },
        { name: 'multipliedByDaysFactor', value: (v, r) => 1.8 * r.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.05 * Math.abs(r.V),
    },
    {
      ask: 'Determine the flow that the main must carry when the fire happens on the day of most use.',
      pick: 'main', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedMeanDay', value: (v, r) => r.day / 86.4 + (1000 * r.Q) / 60 },
        { name: 'leftOutFire', value: (v, r) => r.most / 86.4 },
        { name: 'leftOutTownUse', value: (v, r) => (1000 * r.Q) / 60 },
        { name: 'multipliedFireToo', value: (v, r) => (1.8 * r.day) / 86.4 + (1800 * r.Q) / 60 },
        { name: 'subtractedUse', value: (v, r) => Math.abs((1000 * r.Q) / 60 - r.most / 86.4) },
        { name: 'spreadFireOverDay', value: (v, r) => r.most / 86.4 + r.V / 86.4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.main) >= 0.05 * Math.abs(r.main),
    },
  ],

  solution: (v, r) => [
    `Q = 3.86√${v.P}(1 − 0.01√${v.P}) = ${say(r.Q)} m³/min, or ${g((1000 * r.Q) / 60)} L/s.`,
    `Reserve: ${g(r.Q)}(60)(${v.h}) = ${say(r.V)} m³.`,
    `Day of most use: 1.8(${v.P},000)(${v.u})/86,400 = ${g(r.most / 86.4)} L/s.`,
    `Main: ${g(r.most / 86.4)} + ${g((1000 * r.Q) / 60)} = ${say(r.main)} L/s. Here the fire takes more than half of the flow in the main.`,
  ],

  refs: ['Water supply: fire flow and storage'],

  // Hand-solved: 3.86(5)(0.95) = 18.3; 18.335(240) = 4400; 104.2 + 305.6 = 410.
  reference_instance: { vars: { P: 25, h: 4, u: 200 }, answers: ['18.3', '4400', '410'] },

  status: 'verified',
  bank_version: null,
};
