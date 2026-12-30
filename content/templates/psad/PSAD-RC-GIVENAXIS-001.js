// PSAD-RC-GIVENAXIS-001 — tied column with a given neutral axis: stress of the far bars, axial load, eccentricity.
// Situation. Original scenario and wording (ROADMAP §3).
import { columnAtDepth } from '../../../js/models/columnAtDepth.js';
import { figColumnAtDepth } from '../../../js/figures/hingesAndStuds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-GIVENAXIS-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.short-columns',
  archetype: 'Tied column with a given neutral axis: stress of the far bars, axial load, eccentricity',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 300, max: 500, step: 50, unit: 'mm' },
    h: { min: 400, max: 650, step: 50, unit: 'mm' },
    dp: { min: 60, max: 70, step: 5, unit: 'mm' },
    As: { min: 1000, max: 3000, step: 100, unit: 'mm²' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
    c: { min: 230, max: 480, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'the near bars yield and the far bars do not', test: (v) => { let r; try { r = columnAtDepth(v); } catch { return false; } return r.f2 >= 415 && r.fs >= 60 && r.fs <= 390; } },
    { rule: 'steel ratio from 1 to 3%', test: (v) => (2 * v.As) / (v.b * v.h) >= 0.01 && (2 * v.As) / (v.b * v.h) <= 0.03 && v.h >= v.b && v.h <= 1.5 * v.b },
  ],

  stem: 'A tied concrete column is {b} mm wide and {h} mm deep in the direction of bending. {As} mm² of bars lie near the compression face and another {As} mm² near the opposite face, and the centers of both groups are {dp} mm from their face. f′<sub>c</sub> = {fc} MPa, f<sub>y</sub> = 415 MPa and E<sub>s</sub> = 200 GPa. For one combination of axial load and moment the neutral axis is {c} mm from the compression face when the concrete reaches a strain of 0.003. The bars near the compression face yield. Deduct the concrete displaced by them.',

  figure: figColumnAtDepth,
  model: columnAtDepth,
  live: null,

  items: [
    {
      ask: 'Determine the stress in the bars that are farther from the compression face.',
      pick: 'fs', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'tookYield', value: (v, r) => 415 },
        { name: 'usedWholeDepth', value: (v, r) => (600 * (v.h - v.c)) / v.c },
        { name: 'dividedByDepth', value: (v, r) => (600 * (r.d - v.c)) / r.d },
        { name: 'gaveNearBars', value: (v, r) => (600 * (v.c - v.dp)) / v.c },
        { name: 'usedStressBlock', value: (v, r) => Math.min(600, (600 * (r.d - r.a)) / r.a) },
        { name: 'invertedRatio', value: (v, r) => (600 * v.c) / r.d },
      ],
      valid: (x, v, r) => x > 0 && x <= 700 && Math.abs(x - r.fs) >= 0.05 * r.fs,
    },
    {
      ask: 'Determine the nominal axial load for this position of the neutral axis.',
      pick: 'Pn', unit: 'kN', sig: 3,
      distractors: [
        { name: 'tookYieldInAllBars', value: (v, r) => r.Cc + r.Cs - (v.As * 415) / 1000 },
        { name: 'addedTension', value: (v, r) => r.Pn + 2 * r.T },
        { name: 'leftOutFarBars', value: (v, r) => r.Cc + r.Cs },
        { name: 'leftOutBars', value: (v, r) => r.Cc },
        { name: 'usedNeutralAxisAsBlock', value: (v, r) => r.Pn + (r.Cc * 0.15) / 0.85 },
        { name: 'leftOutNearBars', value: (v, r) => r.Cc - r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pn) >= 0.03 * r.Pn,
    },
    {
      ask: 'Determine the eccentricity of this load from the middle of the column.',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutBars', value: (v, r) => (v.h - r.a) / 2 },
        { name: 'leftOutConcrete', value: (v, r) => ((r.Cs + r.T) * (v.h / 2 - v.dp)) / r.Pn },
        { name: 'subtractedTension', value: (v, r) => ((r.Cc * (v.h - r.a)) / 2 + (r.Cs - r.T) * (v.h / 2 - v.dp)) / r.Pn },
        { name: 'measuredFromFarBars', value: (v, r) => r.e + v.h / 2 - v.dp },
        { name: 'usedConcreteForceOnly', value: (v, r) => (1000 * r.Mn) / r.Cc },
        { name: 'measuredFromFace', value: (v, r) => Math.abs(v.h / 2 - r.e) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.05 * Math.abs(r.e),
    },
  ],

  solution: (v, r) => [
    `d = ${v.h} − ${v.dp} = ${r.d} mm. By similar triangles f<sub>s</sub> = 600(d − c)/c = 600(${r.d} − ${v.c})/${v.c} = ${say(r.fs)} MPa, less than 415 MPa.`,
    `a = 0.85(${v.c}) = ${g(r.a)} mm. Concrete: 0.85(${v.fc})(${g(r.a)})(${v.b})/1000 = ${g(r.Cc)} kN. Near bars: ${v.As}(415 − ${g(0.85 * v.fc)})/1000 = ${g(r.Cs)} kN. Far bars: ${g(r.T)} kN in tension.`,
    `P<sub>n</sub> = ${g(r.Cc)} + ${g(r.Cs)} − ${g(r.T)} = ${say(r.Pn)} kN.`,
    `Moment about the middle: ${g(r.Cc)}(${g((v.h - r.a) / 2)}) + (${g(r.Cs)} + ${g(r.T)})(${v.h / 2 - v.dp}), divided by 1000, gives ${g(r.Mn)} kN·m. e = ${g(r.Mn)}(1000)/${g(r.Pn)} = ${say(r.e)} mm.`,
  ],

  refs: ['NSCP 2015 Section 422: strength under axial load and flexure'],

  // Hand-solved: 600(140)/300 = 280; 2427.6 + 586.8 − 420 = 2590; 488.67/2.5944 = 188.
  reference_instance: { vars: { b: 400, h: 500, dp: 60, As: 1500, fc: 28, c: 300 }, answers: ['280', '2590', '188'] },

  status: 'verified',
  bank_version: null,
};
