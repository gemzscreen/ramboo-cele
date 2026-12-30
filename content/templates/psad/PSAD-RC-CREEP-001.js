// PSAD-RC-CREEP-001 — deflection of a beam with time: multiplier, added deflection, deflection after a partition.
// Situation. Original scenario and wording (ROADMAP §3).
import { creepDeflection } from '../../../js/models/creepDeflection.js';
import { figLastingSag } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-CREEP-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.serviceability',
  archetype: 'Deflection of a beam with time: multiplier, added deflection, deflection after a partition',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 4, max: 10, step: 0.5, unit: 'mm' },
    V: { min: 3, max: 9, step: 0.5, unit: 'mm' },
    s: { min: 20, max: 50, step: 10, unit: '%' },
    As: { min: 400, max: 1300, step: 100, unit: 'mm²' },
    b: { min: 250, max: 350, step: 50, unit: 'mm' },
    d: { min: 400, max: 600, step: 50, unit: 'mm' },
  },
  constraints: [
    { rule: 'the compression steel is 0.25 to 0.8%', test: (v) => { let r; try { r = creepDeflection(v); } catch { return false; } return r.p >= 0.0025 && r.p <= 0.008; } },
  ],

  stem: 'A simply supported concrete beam is {b} mm wide with an effective depth of {d} mm. At midspan it has {As} mm² of compression steel. Its immediate deflection is {D} mm under the dead load and {V} mm more under the full live load. Of the live load, {s}% stays on the beam for good. A masonry partition is built on the beam after the whole dead load is acting and before any live load comes. Take the time factor for sustained loads as 2.0 for five years or more, neglect the weight of the partition, and leave out any deflection with time that took place before the partition was built.',

  figure: figLastingSag,
  model: creepDeflection,
  live: null,

  items: [
    {
      ask: 'Determine the multiplier for the additional deflection from creep and shrinkage after five years or more.',
      pick: 'k', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutSteel', value: (v, r) => 2 },
        { name: 'usedOneYear', value: (v, r) => 1.4 / (1 + 50 * r.p) },
        { name: 'usedSixMonths', value: (v, r) => 1.2 / (1 + 50 * r.p) },
        { name: 'multipliedInstead', value: (v, r) => 2 * (1 + 50 * r.p) },
        { name: 'addedOne', value: (v, r) => 1 + 2 / (1 + 50 * r.p) },
        { name: 'usedHundred', value: (v, r) => 2 / (1 + 100 * r.p) },
      ],
    },
    {
      ask: 'Determine the deflection that creep and shrinkage add after five years or more.',
      pick: 'add', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedDeadOnly', value: (v, r) => r.k * v.D },
        { name: 'usedAllLiveLoad', value: (v, r) => r.k * (v.D + v.V) },
        { name: 'leftOutSteel', value: (v, r) => 2 * (v.D + (v.s / 100) * v.V) },
        { name: 'usedOneYear', value: (v, r) => 0.7 * r.add },
        { name: 'usedLiveOnly', value: (v, r) => (r.k * v.s * v.V) / 100 },
        { name: 'gaveImmediate', value: (v, r) => v.D + (v.s / 100) * v.V },
      ],
    },
    {
      ask: 'Determine the deflection that takes place after the partition is built, counting the full live load.',
      pick: 'after', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutLiveLoad', value: (v, r) => r.add },
        { name: 'addedDeadLoadToo', value: (v, r) => r.add + v.D + v.V },
        { name: 'usedSustainedPart', value: (v, r) => r.add + (v.s / 100) * v.V },
        { name: 'gaveImmediateTotal', value: (v, r) => v.D + v.V },
        { name: 'usedAllLiveWithTime', value: (v, r) => r.k * (v.D + v.V) + v.V },
        { name: 'leftOutSteel', value: (v, r) => 2 * (v.D + (v.s / 100) * v.V) + v.V },
      ],
    },
  ],

  solution: (v, r) => [
    `Compression steel ratio: ${v.As}/[${v.b}(${v.d})] = ${g(r.p)}.`,
    `Multiplier: 2.0/[1 + 50(${g(r.p)})] = ${say(r.k)}.`,
    `Sustained loads cause ${v.D} + ${v.s / 100}(${v.V}) = ${g(v.D + (v.s / 100) * v.V)} mm at once. With time they add ${g(r.k)}(${g(v.D + (v.s / 100) * v.V)}) = ${say(r.add)} mm.`,
    `The dead load had already acted, so its immediate deflection does not reach the partition. The deflection after the partition is the part added with time and the immediate deflection of the live load: ${g(r.add)} + ${v.V} = ${say(r.after)} mm.`,
  ],

  refs: ['NSCP 2015 Section 424.2.4.1.1: time-dependent deflections', 'NSCP 2015 Table 424.2.2: limits for deflection that follows the attachment of nonstructural elements'],

  // Hand-solved: 600/150 000 = 0.004: 2/1.2 = 1.667; 7.5(1.667) = 12.5; 17.5.
  reference_instance: { vars: { D: 6, V: 5, s: 30, As: 600, b: 300, d: 500 }, answers: ['1.67', '12.5', '17.5'] },

  status: 'verified',
  bank_version: null,
};
