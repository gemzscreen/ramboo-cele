// HGE-BUOY-BAMBOORAFT-001 — raft of bamboo poles: load that a pole can carry, part under water, load that can still be added.
// Situation. Original scenario and wording (ROADMAP §3).
import { bambooRaft } from '../../../js/models/bambooRaft.js';
import { figBambooRaft } from '../../../js/figures/bucketsAndRafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-BAMBOORAFT-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Raft of bamboo poles: load that a pole can carry, part under water, load that can still be added',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 5, max: 9, step: 0.5, unit: 'm' },
    D: { min: 80, max: 120, step: 5, unit: 'mm' },
    w: { min: 1.5, max: 3.5, step: 0.1, unit: 'kg/m' },
    n: { min: 20, max: 60, step: 2, unit: 'poles' },
    m: { min: 200, max: 900, step: 20, unit: 'kg' },
  },
  constraints: [
    { rule: 'bamboo that floats well', test: (v) => { let r; try { r = bambooRaft(v); } catch { return false; } return v.w >= 0.22 * r.a && v.w <= 0.4 * r.a; } },
    { rule: 'a raft longer than wide', test: (v) => v.n * v.D <= 600 * v.L },
    { rule: 'a raft that is safe', test: (v) => { let r; try { r = bambooRaft(v); } catch { return false; } return r.s >= 40 && r.s <= 78; } },
  ],

  stem: 'A river raft is made of {n} bamboo poles in one layer. Each pole is {L} m long and {D} mm in outside diameter. The poles are hollow, and walls inside keep the water out. Bamboo of this size has a mass of {w} kg for each meter. Neglect the ropes.',

  figure: figBambooRaft,
  model: bambooRaft,
  live: null,

  items: [
    {
      ask: 'How much mass can one pole carry, besides its own mass, when it is just under water?',
      pick: 'c', unit: 'kg', sig: 3,
      distractors: [
        { name: 'ownMassLeftOut', value: (v, r) => r.a * v.L },
        { name: 'forOneMetre', value: (v, r) => r.a - v.w },
        { name: 'ownMassAdded', value: (v, r) => (r.a + v.w) * v.L },
        { name: 'squarePole', value: (v, r) => (1000 * (v.D / 1000) ** 2 - v.w) * v.L },
        { name: 'halfUnder', value: (v, r) => (r.a / 2 - v.w) * v.L },
        { name: 'poleMass', value: (v, r) => v.w * v.L },
        { name: 'half', value: (v, r) => r.c / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'The raft carries people and goods of {m} kg. What part of the volume of the poles is under water?',
      pick: 's', unit: '%', sig: 3,
      distractors: [
        { name: 'raftLeftOut', value: (v, r) => (100 * v.m) / (v.n * v.L * r.a) },
        { name: 'dryPart', value: (v, r) => 100 - r.s },
        { name: 'ownPartOnly', value: (v, r) => (100 * v.w) / r.a },
        { name: 'overNetLoad', value: (v, r) => (100 * v.m) / (v.n * r.c) },
        { name: 'ownSubtracted', value: (v, r) => (100 * (v.m - v.n * v.w * v.L)) / (v.n * v.L * r.a) },
        { name: 'ownTwice', value: (v, r) => (100 * (v.m + 2 * v.n * v.w * v.L)) / (v.n * v.L * r.a) },
        { name: 'overLoadOfPoles', value: (v, r) => (100 * (v.m + v.n * v.w * v.L)) / (v.n * r.c) },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.s },
        { name: 'squarePoles', value: (v, r) => (r.s * Math.PI) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s && x < 97,
    },
    {
      ask: 'How much more can be loaded until the poles are just under water?',
      pick: 'x', unit: 'kg', sig: 3,
      distractors: [
        { name: 'allOfIt', value: (v, r) => v.n * r.c },
        { name: 'ownMassLeftOut', value: (v, r) => v.n * r.a * v.L - v.m },
        { name: 'loadAdded', value: (v, r) => v.n * r.c + v.m },
        { name: 'half', value: (v, r) => r.x / 2 },
        { name: 'ownTwice', value: (v, r) => v.n * (r.a - 2 * v.w) * v.L - v.m },
        { name: 'dryShareOfLoad', value: (v, r) => (v.m * (100 - r.s)) / r.s },
        { name: 'double', value: (v, r) => 2 * r.x },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `One meter of pole pushes away 1000π(${v.D / 1000})²/4 = ${g(r.a)} kg of water and has a mass of ${v.w} kg. The rest can carry load: (${g(r.a)} − ${v.w})(${v.L}) = ${say(r.c)} kg.`,
    `All poles have a mass of ${v.n}(${v.w})(${v.L}) = ${g(v.n * v.w * v.L)} kg. With the load it is ${g(v.n * v.w * v.L + v.m)} kg, and all poles under water would push away ${g(v.n * v.L * r.a)} kg. Part: ${g(v.n * v.w * v.L + v.m)}/${g(v.n * v.L * r.a)} = ${g(r.s / 100)}, which is ${say(r.s)}%.`,
    `${v.n} poles can carry ${v.n}(${g(r.c)}) = ${g(v.n * r.c)} kg, so ${g(v.n * r.c)} − ${v.m} = ${say(r.x)} kg can be added. A careful owner stays far below this. People who stand on one side tilt the raft, and old bamboo soaks up water and floats less.`,
  ],

  refs: ['Hydrostatics: buoyancy'],

  // Hand-solved: 7.853982 - 2.2 = 5.653982, x 6 = 33.92389; 896/1413.717 = 63.379%; 1017.717 - 500 = 517.717.
  reference_instance: { vars: { L: 6, D: 100, w: 2.2, n: 30, m: 500 }, answers: ['33.9', '63.4', '518'] },

  status: 'verified',
  bank_version: null,
};
