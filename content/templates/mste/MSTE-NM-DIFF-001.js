// MSTE-NM-DIFF-001 — acceleration from three positions at equal times.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { centralDiff } from '../../../js/models/centralDiff.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-DIFF-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-calculus',
  archetype: 'Acceleration from three positions at equal times',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    s1: { min: 8, max: 24, step: 0.5, unit: 'm' },
    s2: { min: 24, max: 50, step: 0.5, unit: 'm' },
    s3: { min: 44, max: 90, step: 0.5, unit: 'm' },
    h: { min: 1.5, max: 3, step: 0.5, unit: 's' },
  },
  constraints: [
    { rule: 'the acceleration is 0.4 to 1.5 m/s²', test: (v) => { let r; try { r = centralDiff(v); } catch { return false; } return r.a >= 0.4 && r.a <= 1.5; } },
    { rule: 'the speed is 5 to 14 m/s', test: (v) => { let r; try { r = centralDiff(v); } catch { return false; } return r.v >= 5 && r.v <= 14; } },
    { rule: 'the truck moved forward at the start', test: (v) => 1.5 * v.s2 * 2 > 3 * v.s1 + v.s3 - v.s2 + 4 && v.s2 - v.s1 >= 6 },
  ],

  stem: 'A camera beside a haul road shows a truck at {s1} m, {s2} m and {s3} m from a mark, at three times that are {h} s apart.',

  figure: null,
  model: centralDiff,
  live: null,

  items: [
    {
      ask: 'Estimate the acceleration of the truck at the middle reading by central differences.',
      pick: 'a', unit: 'm/s²', sig: 3,
      distractors: [
        { name: 'forgotToSquareTime', value: (v, r) => r.a * v.h },
        { name: 'gaveHalf', value: (v, r) => r.a / 2 },
        { name: 'doubledTime', value: (v, r) => r.a / 4 },
        { name: 'doubledIt', value: (v, r) => 2 * r.a },
        { name: 'usedMeanSpeedOverTime', value: (v, r) => r.v / v.h },
        { name: 'dividedOnceMore', value: (v, r) => r.a / v.h },
      ],
      valid: (x) => x <= 6,
    },
  ],

  solution: (v, r) => [
    `Mean speeds: (${v.s2} − ${v.s1})/${v.h} = ${g((v.s2 - v.s1) / v.h)} m/s, then (${v.s3} − ${v.s2})/${v.h} = ${g((v.s3 - v.s2) / v.h)} m/s.`,
    `These belong to times ${v.h} s apart, so a = (${g((v.s3 - v.s2) / v.h)} − ${g((v.s2 - v.s1) / v.h)})/${v.h} = ${say(r.a)} m/s².`,
    `In one line: a = (s<sub>1</sub> − 2s<sub>2</sub> + s<sub>3</sub>)/h².`,
  ],

  refs: ['Numerical methods: central differences, second derivative'],

  // Hand-solved: (10 − 48 + 44)/4 = 1.50.
  reference_instance: { vars: { s1: 10, s2: 24, s3: 44, h: 2 }, answers: ['1.50'] },

  status: 'verified',
  bank_version: null,
};
