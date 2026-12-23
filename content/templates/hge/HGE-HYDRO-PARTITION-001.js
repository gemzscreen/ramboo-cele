// HGE-HYDRO-PARTITION-001 — partition wall between two tanks: net force, line of action, moment at the base.
// Situation. Original scenario and wording (ROADMAP §3).
import { partitionWall } from '../../../js/models/partitionWall.js';
import { figPartition } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-PARTITION-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Partition wall between two tanks: net force, line of action, moment at the base',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 2, max: 8, step: 1, unit: 'm' },
    h1: { min: 2.5, max: 4.5, step: 0.25, unit: 'm' },
    h2: { min: 0.75, max: 2.5, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the depths differ by 1 m or more', test: (v) => v.h1 - v.h2 >= 1 },
  ],

  stem: 'A concrete partition divides a treatment basin into two cells with a level floor. The partition is a vertical wall {b} m long, fixed to the floor and free along its top. The joints at its two ends are watertight but give no support. During cleaning, fresh water is {h1} m deep in the first cell and {h2} m deep in the second, below the top of the wall in both. Water weighs 9.81 kN/m³.',

  figure: figPartition,
  model: partitionWall,
  live: null,

  items: [
    {
      ask: 'Determine the net horizontal force of the water on the partition.',
      pick: 'net', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveDeeperSide', value: (v, r) => r.F1 },
        { name: 'addedTheForces', value: (v, r) => r.F1 + r.F2 },
        { name: 'usedDifferenceOfDepths', value: (v, r) => (9.81 * (v.h1 - v.h2) ** 2 * v.b) / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.net },
        { name: 'leftOutLength', value: (v, r) => r.net / v.b },
      ],
    },
    {
      ask: 'How far above the floor does the net force act?',
      pick: 'z', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedThirdOfDeeper', value: (v, r) => v.h1 / 3 },
        { name: 'usedThirdOfDifference', value: (v, r) => (v.h1 - v.h2) / 3 },
        { name: 'addedTheMoments', value: (v, r) => (r.F1 * v.h1 + r.F2 * v.h2) / (3 * r.net) },
        { name: 'usedHalfOfDeeper', value: (v, r) => v.h1 / 2 },
        { name: 'usedThirdAboveShallower', value: (v, r) => v.h2 + (v.h1 - v.h2) / 3 },
      ],
    },
    {
      ask: 'Determine the total bending moment at the base of the partition.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutShallowSide', value: (v, r) => (r.F1 * v.h1) / 3 },
        { name: 'usedThirdOfDeeper', value: (v, r) => (r.net * v.h1) / 3 },
        { name: 'addedTheMoments', value: (v, r) => (r.F1 * v.h1 + r.F2 * v.h2) / 3 },
        { name: 'usedHalfOfDeeper', value: (v, r) => (r.net * v.h1) / 2 },
        { name: 'leftOutLength', value: (v, r) => r.M / v.b },
      ],
    },
  ],

  solution: (v, r) => [
    `First cell: F₁ = 9.81(${v.h1})²(${v.b})/2 = ${g(r.F1)} kN, at ${v.h1}/3 = ${g(v.h1 / 3)} m. Second cell: F₂ = 9.81(${v.h2})²(${v.b})/2 = ${g(r.F2)} kN, at ${g(v.h2 / 3)} m.`,
    `Net force: ${g(r.F1)} − ${g(r.F2)} = ${say(r.net)} kN.`,
    `Moment at the base: ${g(r.F1)}(${g(v.h1 / 3)}) − ${g(r.F2)}(${g(v.h2 / 3)}) = ${say(r.M)} kN·m.`,
    `Line of action of the net force: ${g(r.M)}/${g(r.net)} = ${say(r.z)} m above the floor.`,
  ],

  refs: ['Hydrostatic force on a vertical wall: γh²b/2 at h/3 from the bottom'],

  // Hand-solved: 88.29 − 22.07 = 66.22; 88.29 − 11.04 = 77.25; 77.254/66.2175 = 1.1667.
  reference_instance: { vars: { b: 2, h1: 3, h2: 1.5 }, answers: ['66.2', '1.17', '77.3'] },

  status: 'verified',
  bank_version: null,
};
