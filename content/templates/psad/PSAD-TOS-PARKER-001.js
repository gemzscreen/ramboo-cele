// PSAD-TOS-PARKER-001 — truss with a sloping top chord: bottom chord, top chord and diagonal beside the end panel.
// Situation. Original scenario and wording (ROADMAP §3).
import { taperTruss } from '../../../js/models/taperTruss.js';
import { figTaperTruss } from '../../../js/figures/bracesAndSpans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-PARKER-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.trusses',
  archetype: 'Truss with a sloping top chord: bottom chord, top chord and diagonal beside the end panel',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 20, max: 80, step: 5, unit: 'kN' },
    p: { min: 4, max: 6, step: 0.5, unit: 'm' },
    h1: { min: 3, max: 5.5, step: 0.25, unit: 'm' },
    h2: { min: 4, max: 7, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the chord slopes clearly', test: (v) => v.h2 - v.h1 >= 0.75 && v.h2 - v.h1 <= 0.35 * v.p },
    { rule: 'the diagonal is clearly in tension', test: (v) => { let r; try { r = taperTruss(v); } catch { return false; } return r.X >= 0.12 * r.B; } },
  ],

  stem: 'A bridge truss has six panels of {p} m, with a pin at L₀ and a roller at L₆. Its top chord slopes. The posts over L₁ and L₅ are {h1} m high, and those over L₂ and L₄ are {h2} m high. The diagonals run down toward the middle, so the second panel has the diagonal U₁L₂. Each of the five bottom joints between the supports carries {P} kN, with the weight of the truss included. All joints are pinned.',

  figure: figTaperTruss,
  model: taperTruss,
  live: null,

  items: [
    {
      ask: 'Determine the tension in the bottom chord L₁L₂.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'secondPost', value: (v, r) => (2.5 * v.P * v.p) / v.h2 },
        { name: 'momentAtL2', value: (v, r) => (4 * v.P * v.p) / v.h1 },
        { name: 'topChord', value: (v, r) => r.H },
        { name: 'threeLoads', value: (v, r) => (3 * v.P * v.p) / v.h1 },
        { name: 'twoLoads', value: (v, r) => (2 * v.P * v.p) / v.h1 },
        { name: 'loadTakenOff', value: (v, r) => (1.5 * v.P * v.p) / v.h1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
    {
      ask: 'Determine the compression in the top chord U₁U₂.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'levelPart', value: (v, r) => r.H },
        { name: 'firstPost', value: (v, r) => (4 * v.P * r.c) / v.h1 },
        { name: 'momentAtL1', value: (v, r) => (2.5 * v.P * r.c) / v.h1 },
        { name: 'noLoad', value: (v, r) => (5 * v.P * r.c) / v.h2 },
        { name: 'projectedTwice', value: (v, r) => r.H * v.p / r.c },
        { name: 'momentOfL1', value: (v, r) => (2.5 * v.P * r.c) / v.h2 },
        { name: 'halfWay', value: (v, r) => (r.T + r.B) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.02 * r.T,
    },
    {
      ask: 'Determine the tension in the diagonal U₁L₂.',
      pick: 'D', unit: 'kN', sig: 3,
      distractors: [
        { name: 'levelChords', value: (v, r) => (1.5 * v.P * r.d) / v.h1 },
        { name: 'levelPart', value: (v, r) => r.X },
        { name: 'uprightPart', value: (v, r) => (r.X * v.h1) / v.p },
        { name: 'fullReaction', value: (v, r) => (2.5 * v.P * r.d) / v.h1 },
        { name: 'chordAdded', value: (v, r) => ((1.5 * v.P + (r.H * (v.h2 - v.h1)) / v.p) * r.d) / v.h1 },
        { name: 'secondPost', value: (v, r) => (r.X * Math.hypot(v.p, v.h2)) / v.p },
        { name: 'twoPosts', value: (v, r) => (1.5 * v.P * Math.hypot(v.p, v.h2)) / v.h2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `Each support carries 2.5(${v.P}) = ${2.5 * v.P} kN. Cut the second panel. Moments about U₁, which lies over L₁: B(${v.h1}) = ${2.5 * v.P}(${v.p}), so B = ${say(r.B)} kN.`,
    `Moments about L₂: ${2.5 * v.P}(${2 * v.p}) − ${v.P}(${v.p}) = ${g(4 * v.P * v.p)} kN·m. Moved along its line to the point over L₂, the chord U₁U₂ has the level part ${g(4 * v.P * v.p)}/${v.h2} = ${g(r.H)} kN. Along the slope: ${g(r.H)}(${g(r.c)}/${v.p}) = ${say(r.T)} kN.`,
    `Level forces on the part to the left: the diagonal must supply ${g(r.H)} − ${g(r.B)} = ${g(r.X)} kN. D = ${g(r.X)}(${g(r.d)}/${v.p}) = ${say(r.D)} kN.`,
    `Check with the shear in the panel, 1.5(${v.P}) = ${1.5 * v.P} kN: the diagonal takes ${g((r.X * v.h1) / v.p)} kN and the sloping chord ${g((r.H * (v.h2 - v.h1)) / v.p)} kN of it. The sloping chord makes the work of the diagonal lighter.`,
  ],

  refs: ['Theory of structures: trusses, method of sections'],

  // Hand-solved: 40 kN, 5 m, 4 and 5 m: 125; 160(sqrt 26/5) = 163.170; 35(sqrt 41/5) = 44.8219.
  reference_instance: { vars: { P: 40, p: 5, h1: 4, h2: 5 }, answers: ['125', '163', '44.8'] },

  status: 'verified',
  bank_version: null,
};
