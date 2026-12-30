// PSAD-TOS-LIVEOVER-001 — live load on a beam with an overhang: reaction, uplift, moment at the middle.
// Situation. Original scenario and wording (ROADMAP §3).
import { loadedOverhang } from '../../../js/models/loadedOverhang.js';
import { figOverhangLoads } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-LIVEOVER-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.influence-lines',
  archetype: 'Live load on a beam with an overhang: reaction, uplift, moment at the middle',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 6, max: 12, step: 1, unit: 'm' },
    c: { min: 1.5, max: 3.5, step: 0.5, unit: 'm' },
    w: { min: 6, max: 16, step: 1, unit: 'kN/m' },
    P: { min: 20, max: 80, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the overhang is at most 40% of the span', test: (v) => v.c <= 0.4 * v.L },
    { rule: 'the uplift is at least 5 kN', test: (v) => { let r; try { r = loadedOverhang(v); } catch { return false; } return r.up >= 5; } },
  ],

  stem: 'A beam rests on supports A and B, {L} m apart, and goes on {c} m past B to a free end. The live load has a uniform part of {w} kN/m, which may cover any parts of the beam, and one load of {P} kN, which may stand at any point. Both act at the same time. Neglect the weight of the beam.',

  figure: figOverhangLoads,
  model: loadedOverhang,
  live: null,

  items: [
    {
      ask: 'Determine the largest reaction that the live load can cause at B.',
      pick: 'RB', unit: 'kN', sig: 3,
      distractors: [
        { name: 'loadedSpanOnly', value: (v, r) => (v.w * v.L) / 2 + v.P },
        { name: 'putLoadAtB', value: (v, r) => r.RB - (v.P * v.c) / v.L },
        { name: 'leftOutOverhangLoad', value: (v, r) => (v.w * v.L) / 2 + (v.P * (v.L + v.c)) / v.L },
        { name: 'sharedEqually', value: (v, r) => (v.w * (v.L + v.c)) / 2 + v.P },
        { name: 'leftOutLever', value: (v, r) => v.w * (v.L + v.c) + v.P },
        { name: 'addedUplift', value: (v, r) => r.RB + r.up },
      ],
    },
    {
      ask: 'The live load can lift the beam off A. Determine the largest upward pull on A that must be resisted, from the live load alone.',
      pick: 'up', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutUniform', value: (v, r) => (v.P * v.c) / v.L },
        { name: 'leftOutHalf', value: (v, r) => (v.w * v.c ** 2 + v.P * v.c) / v.L },
        { name: 'loadedWholeBeam', value: (v, r) => Math.abs(r.up - (v.w * v.L) / 2) },
        { name: 'dividedByWholeLength', value: (v, r) => (r.up * v.L) / (v.L + v.c) },
        { name: 'halfThePointLoad', value: (v, r) => r.up - (v.P * v.c) / (2 * v.L) },
      ],
    },
    {
      ask: 'Determine the largest positive moment that the live load can cause halfway between A and B.',
      pick: 'Mp', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'loadedOverhangToo', value: (v, r) => r.Mp - (v.w * v.c ** 2) / 4 },
        { name: 'leftOutPointLoad', value: (v, r) => (v.w * v.L ** 2) / 8 },
        { name: 'usedWholeLength', value: (v, r) => (v.w * (v.L + v.c) ** 2) / 8 + (v.P * (v.L + v.c)) / 4 },
        { name: 'usedEighthForBoth', value: (v, r) => (v.w * v.L ** 2) / 8 + (v.P * v.L) / 8 },
        { name: 'usedHalfSpanLever', value: (v, r) => (v.w * v.L ** 2) / 8 + (v.P * v.L) / 2 },
        { name: 'subtractedOverhangMoment', value: (v, r) => r.Mp - r.Mn / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Influence line of the reaction at B: 0 at A, 1 at B and (${v.L} + ${v.c})/${v.L} = ${g((v.L + v.c) / v.L)} at the free end. Load the whole beam and put the single load at the free end.`,
    `R<sub>B</sub> = ${v.w}(${g(v.L + v.c)})²/[2(${v.L})] + ${v.P}(${g((v.L + v.c) / v.L)}) = ${say(r.RB)} kN.`,
    `Influence line of the reaction at A: it is negative only past B, down to −${v.c}/${v.L} at the free end. Load only that part.`,
    `Uplift = ${v.w}(${v.c})²/[2(${v.L})] + ${v.P}(${v.c})/${v.L} = ${say(r.up)} kN.`,
    `Moment at the middle of AB: the influence line is ${g(v.L / 4)} m high there and negative past B. Load only AB and put the single load at the middle: ${v.w}(${v.L})²/8 + ${v.P}(${v.L})/4 = ${say(r.Mp)} kN·m.`,
  ],

  refs: ['Structural analysis: influence lines and position of live loads'],

  // Hand-solved: 10(10)²/16 + 30(1.25) = 100; 2.5 + 7.5 = 10; 80 + 60 = 140.
  reference_instance: { vars: { L: 8, c: 2, w: 10, P: 30 }, answers: ['100', '10.0', '140'] },

  status: 'verified',
  bank_version: null,
};
