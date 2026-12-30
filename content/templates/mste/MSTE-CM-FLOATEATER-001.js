// MSTE-CM-FLOATEATER-001 — activity that starts late and takes longer: delay of the whole project.
// Single item. Original scenario and wording (ROADMAP §3).
import { floatEater } from '../../../js/models/floatEater.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-FLOATEATER-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'Activity that starts late and takes longer: delay of the whole project',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    E: { min: 6, max: 30, step: 1, unit: 'day' },
    d: { min: 4, max: 15, step: 1, unit: 'days' },
    F: { min: 18, max: 60, step: 1, unit: 'day' },
    s: { min: 2, max: 9, step: 1, unit: 'days' },
    x: { min: 1, max: 8, step: 1, unit: 'days' },
  },
  constraints: [
    { rule: 'the float is used up, but not by one cause alone', test: (v) => v.F - v.E - v.d >= 3 && v.F - v.E - v.d <= 10 && v.s < v.F - v.E - v.d && v.x < v.F - v.E - v.d && v.s + v.x >= v.F - v.E - v.d + 2 },
    { rule: 'the two causes differ', test: (v) => v.s !== v.x },
  ],

  stem: 'In the network of a project, the waterproofing of a basement can start at the end of day {E}, takes {d} days and must be finished by the end of day {F} at the latest. The membrane arrives late, so the work starts {s} days after its early start. Rain makes it take {x} days longer than planned. All other activities go as planned.',

  figure: null,
  model: floatEater,
  live: null,

  items: [
    {
      ask: 'By how many days does the whole project finish late?',
      pick: 'Z', unit: 'days', sig: 3, decimals: 0,
      distractors: [
        { name: 'allLostDays', value: (v, r) => v.s + v.x },
        { name: 'float', value: (v, r) => r.T },
        { name: 'lateStart', value: (v, r) => v.s },
        { name: 'rain', value: (v, r) => v.x },
        { name: 'oneMore', value: (v, r) => r.Z + 1 },
        { name: 'floatAdded', value: (v, r) => v.s + v.x + r.T },
        { name: 'oneLess', value: (v, r) => r.Z - 1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Z) >= 1,
    },
  ],

  solution: (v, r) => [
    `Total float: ${v.F} − ${v.E} − ${v.d} = ${r.T} days. So many days may be lost without harm to the project.`,
    `Days lost: ${v.s} + ${v.x} = ${v.s + v.x}.`,
    `The project finishes ${v.s + v.x} − ${r.T} = ${say(r.Z)} days late. Neither cause alone would have moved the end date. The float belongs to the whole path, so other activities after this one have none left either.`,
  ],

  refs: ['Construction management: critical path method, total float'],

  // Hand-solved: day 12, 8 days, day 26, 5 and 4 days: 3.
  reference_instance: { vars: { E: 12, d: 8, F: 26, s: 5, x: 4 }, answers: ['3'] },

  status: 'verified',
  bank_version: null,
};
