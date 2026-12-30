// PSAD-CODE-MASONRY-001 — reinforced masonry wall: slenderness, allowable axial stress, load per meter.
// Situation. Original scenario and wording (ROADMAP §3).
import { masonryWall } from '../../../js/models/masonryWall.js';
import { figMasonryWall } from '../../../js/figures/testsAndLimits.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-MASONRY-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.masonry-timber-provisions',
  archetype: 'Reinforced masonry wall: slenderness, allowable axial stress, load per meter',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    t: { min: 150, max: 300, step: 50, unit: 'mm' },
    h: { min: 2.4, max: 4.2, step: 0.1, unit: 'm' },
    fm: { min: 9, max: 18, step: 0.5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'slenderness from 35 to 95', test: (v) => { const x = (1000 * v.h * Math.sqrt(12)) / v.t; return x >= 35 && x <= 95; } },
  ],

  stem: 'A reinforced masonry wall of concrete blocks is {t} mm thick, with every cell filled with grout. Its effective height is {h} m, and the masonry strength is {fm} MPa. The wall carries a uniform vertical load through its center. For working stress design use F<sub>a</sub> = 0.25f′<sub>m</sub>[1 − (h′/140r)²], which holds for h′/r up to 99. Take the full thickness as effective. The work has special inspection, so the full stress applies.',

  figure: figMasonryWall,
  model: masonryWall,
  live: null,

  items: [
    {
      ask: 'Determine the slenderness ratio h′/r of the wall.',
      pick: 'ratio', unit: '', sig: 3,
      distractors: [
        { name: 'usedThickness', value: (v, r) => (1000 * v.h) / v.t },
        { name: 'usedHalfThickness', value: (v, r) => (2000 * v.h) / v.t },
        { name: 'usedQuarterOfThickness', value: (v, r) => (1000 * v.h) / (0.25 * v.t) },
        { name: 'usedHalfHeight', value: (v, r) => r.ratio / 2 },
        { name: 'usedSquareRootOfSix', value: (v, r) => r.ratio / Math.SQRT2 },
      ],
    },
    {
      ask: 'Determine the allowable axial compressive stress.',
      pick: 'Fa', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutSlenderness', value: (v, r) => 0.25 * v.fm },
        { name: 'leftOutSquare', value: (v, r) => 0.25 * v.fm * (1 - r.ratio / 140) },
        { name: 'usedOneThird', value: (v, r) => (r.Fa * 4) / 3 },
        { name: 'leftOutOneFourth', value: (v, r) => 4 * r.Fa },
        { name: 'usedNinetyNine', value: (v, r) => 0.25 * v.fm * Math.abs(1 - (r.ratio / 99) ** 2) },
        { name: 'usedOneFifth', value: (v, r) => 0.8 * r.Fa },
      ],
    },
    {
      ask: 'Determine the allowable vertical load on each meter of the wall.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSlenderness', value: (v, r) => 0.25 * v.fm * v.t },
        { name: 'usedHalfStress', value: (v, r) => r.P / 2 },
        { name: 'leftOutSquare', value: (v, r) => 0.25 * v.fm * (1 - r.ratio / 140) * v.t },
        { name: 'usedHollowWall', value: (v, r) => 0.6 * r.P },
        { name: 'leftOutOneFourth', value: (v, r) => 4 * r.P },
      ],
    },
  ],

  solution: (v, r) => [
    `Radius of gyration of the solid section: r = t/√12 = ${v.t}/√12 = ${g(r.r)} mm. h′/r = ${g(1000 * v.h)}/${g(r.r)} = ${say(r.ratio)}, below 99.`,
    `Allowable stress: 0.25(${v.fm})[1 − (${g(r.ratio)}/140)²] = ${g(0.25 * v.fm)}(${g(r.factor)}) = ${say(r.Fa)} MPa.`,
    `Load on one meter: ${g(r.Fa)}(${v.t})(1000)/1000 = ${say(r.P)} kN.`,
  ],

  refs: ['Working stress design of reinforced masonry walls, allowable axial compressive stress (NSCP 2015 Chapter 7)'],

  // Hand-solved: r = 57.74; 3500/57.74 = 60.62; 0.25(13)(1 - 0.1875) = 2.6406; × 200 = 528.1.
  reference_instance: { vars: { t: 200, h: 3.5, fm: 13 }, answers: ['60.6', '2.64', '528'] },

  status: 'verified',
  bank_version: null,
};
