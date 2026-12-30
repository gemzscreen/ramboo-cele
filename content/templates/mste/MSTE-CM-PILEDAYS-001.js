// MSTE-CM-PILEDAYS-001 — pile rig: working days for the piles of a pier.
// Single item. Original scenario and wording (ROADMAP §3).
import { pileDays } from '../../../js/models/pileDays.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-PILEDAYS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Pile rig: working days for the piles of a pier',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    N: { min: 60, max: 240, step: 10, unit: 'piles' },
    L: { min: 18, max: 36, step: 2, unit: 'm' },
    v: { min: 0.4, max: 1.2, step: 0.1, unit: 'm/min' },
    j: { min: 1, max: 2, step: 1, unit: '' },
    c: { min: 20, max: 45, step: 5, unit: 'min' },
    k: { min: 15, max: 35, step: 5, unit: 'min' },
    E: { min: 45, max: 50, step: 5, unit: 'min' },
    h: { min: 8, max: 10, step: 1, unit: 'h' },
  },
  constraints: [
    { rule: 'no part of the cycle is all of it', test: (v) => v.L / v.v >= 0.2 * (v.j * v.c + v.k) && v.L / v.v <= 4 * (v.j * v.c + v.k) },
  ],

  stem: 'One rig drives all {N} piles of a pier. A pile goes {L} m into the ground at a mean speed of {v} m/min. The piles come in sections. The number of welded joints in each pile is {j}, and the rig waits {c} minutes at each joint. Moving the rig to a pile and setting it up takes {k} minutes for each pile. The crew works {E} minutes in each hour, {h} hours a day.',

  figure: null,
  model: pileDays,
  live: null,

  items: [
    {
      ask: 'How many days of work is this for the rig, parts of a day counted?',
      pick: 'D', unit: 'days', sig: 3,
      distractors: [
        { name: 'fullHour', value: (v, r) => (v.N * r.m) / (60 * v.h) },
        { name: 'noJoints', value: (v, r) => (v.N * (r.m - v.j * v.c)) / (v.E * v.h) },
        { name: 'noMove', value: (v, r) => (v.N * (r.m - v.k)) / (v.E * v.h) },
        { name: 'oneMoreJoint', value: (v, r) => (v.N * (r.m + v.c)) / (v.E * v.h) },
        { name: 'drivingOnly', value: (v, r) => (v.N * v.L) / v.v / (v.E * v.h) },
        { name: 'speedTurned', value: (v, r) => (v.N * (v.L * v.v + v.j * v.c + v.k)) / (v.E * v.h) },
        { name: 'moveTwice', value: (v, r) => (v.N * (r.m + v.k)) / (v.E * v.h) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `One pile: driving ${v.L}/${v.v} = ${g(v.L / v.v)} min, joints ${v.j}(${v.c}) = ${v.j * v.c} min, moving ${v.k} min, together ${g(r.m)} min.`,
    `All piles take ${v.N}(${g(r.m)}) = ${g(v.N * r.m)} min. A day has ${v.E}(${v.h}) = ${v.E * v.h} working minutes, so the rig needs ${say(r.D)} days. Longer sections that need fewer joints may save more time than a faster hammer.`,
  ],

  refs: ['Construction equipment: pile driving production'],

  // Hand-solved: 100 piles, 30 m at 0.6, 2 joints of 25, 20, 50 min, 8 h: 120 min; 12 000/400 = 30.
  reference_instance: { vars: { N: 100, L: 30, v: 0.6, j: 2, c: 25, k: 20, E: 50, h: 8 }, answers: ['30.0'] },

  status: 'verified',
  bank_version: null,
};
