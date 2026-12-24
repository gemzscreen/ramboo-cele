// MSTE-CM-BUCKET-001 — tower crane with a concrete bucket: hours to place the concrete.
// Single item. Original scenario and wording (ROADMAP §3).
import { craneBucket } from '../../../js/models/craneBucket.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-BUCKET-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Tower crane with a concrete bucket: hours to place the concrete',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    H: { min: 15, max: 60, step: 5, unit: 'm' },
    up: { min: 30, max: 60, step: 5, unit: 'm/min' },
    dn: { min: 40, max: 80, step: 5, unit: 'm/min' },
    f: { min: 2, max: 5, step: 0.5, unit: 'min' },
    q: { min: 0.5, max: 1.5, step: 0.1, unit: 'm³' },
    V: { min: 20, max: 60, step: 1, unit: 'm³' },
    m: { min: 45, max: 55, step: 5, unit: 'min' },
  },
  constraints: [
    { rule: 'the hook goes down faster than up', test: (v) => v.dn > v.up },
    { rule: 'the pour takes 2 to 10 hours', test: (v) => { let r; try { r = craneBucket(v); } catch { return false; } return r.T >= 2 && r.T <= 10; } },
  ],

  stem: 'A tower crane lifts concrete for columns with a bucket that holds {q} m³. The floor is {H} m above the place where the bucket is filled. The hook moves up at {up} m/min and down at {dn} m/min, and filling, swinging and emptying add {f} minutes to every cycle. The crane works {m} minutes in each hour.',

  figure: null,
  model: craneBucket,
  live: null,

  items: [
    {
      ask: 'How many hours does the crane need to place {V} m³ of concrete?',
      pick: 'T', unit: 'hours', sig: 3,
      distractors: [
        { name: 'usedSixtyMinutes', value: (v, r) => (r.N * r.cyc) / 60 },
        { name: 'leftOutReturn', value: (v, r) => (v.V * (v.H / v.up + v.f)) / (v.m * v.q) },
        { name: 'leftOutFixedTime', value: (v, r) => (v.V * (r.cyc - v.f)) / (v.m * v.q) },
        { name: 'leftOutLift', value: (v, r) => (v.V * v.f) / (v.m * v.q) },
        { name: 'leftOutBucket', value: (v, r) => (v.V * r.cyc) / v.m },
        { name: 'usedSlowSpeedTwice', value: (v, r) => (v.V * ((2 * v.H) / v.up + v.f)) / (v.m * v.q) },
        { name: 'doubledTheLift', value: (v, r) => (v.V * (2 * (r.cyc - v.f) + v.f)) / (v.m * v.q) },
        { name: 'countedFixedTwice', value: (v, r) => (v.V * (r.cyc + v.f)) / (v.m * v.q) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.05 * Math.abs(r.T),
    },
  ],

  solution: (v, r) => [
    `Time of a cycle: ${v.H}/${v.up} + ${v.H}/${v.dn} + ${v.f} = ${g(r.cyc)} minutes.`,
    `Cycles: ${v.V}/${v.q} = ${g(v.V / v.q)}, so the crane lifts ${r.N} buckets.`,
    `Time: ${r.N}(${g(r.cyc)}) = ${g(r.N * r.cyc)} minutes of work. At ${v.m} minutes in each hour this takes ${g(r.N * r.cyc)}/${v.m} = ${say(r.T)} hours.`,
  ],

  refs: ['Construction equipment: cycle time and output of a crane'],

  // Hand-solved: 57(4)/50 = 4.56.
  reference_instance: { vars: { H: 30, up: 40, dn: 60, f: 2.75, q: 0.8, V: 45, m: 50 }, answers: ['4.56'] },

  status: 'verified',
  bank_version: null,
};
