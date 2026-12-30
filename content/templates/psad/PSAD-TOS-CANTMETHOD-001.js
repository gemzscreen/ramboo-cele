// PSAD-TOS-CANTMETHOD-001 — cantilever method, one story and two bays: centroid of the columns, axial load, shear.
// Situation. Original scenario and wording (ROADMAP §3).
import { cantileverFrame } from '../../../js/models/cantileverFrame.js';
import { figCantileverFrame } from '../../../js/figures/hingesAndStuds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-CANTMETHOD-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Cantilever method, one story and two bays: centroid of the columns, axial load, shear',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 40, max: 120, step: 10, unit: 'kN' },
    h: { min: 3, max: 4.5, step: 0.5, unit: 'm' },
    a: { min: 5, max: 8, step: 0.5, unit: 'm' },
    b: { min: 4, max: 7, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the bays differ, the left one is the wider', test: (v) => v.a - v.b >= 1 && v.a - v.b <= 2.5 },
  ],

  stem: 'A frame of one story has three columns of equal cross section. The left bay is {a} m wide, the right bay is {b} m wide, and the columns are {h} m high and fixed at the base. A horizontal force of {H} kN acts at the level of the beams, at the left column. Analyze the frame by the cantilever method, with points of inflection at the middle of every column and beam.',

  figure: figCantileverFrame,
  model: cantileverFrame,
  live: null,

  items: [
    {
      ask: 'How far from the left column is the centroid of the three columns?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'tookMiddle', value: (v, r) => (v.a + v.b) / 2 },
        { name: 'gaveLeftBay', value: (v, r) => v.a },
        { name: 'measuredFromRight', value: (v, r) => v.a + v.b - r.x },
        { name: 'swappedBays', value: (v, r) => (2 * v.b + v.a) / 3 },
        { name: 'leftOutThird', value: (v, r) => (2 * v.a + v.b) / 2 },
        { name: 'leftOutLeftColumn', value: (v, r) => (v.a + v.a + v.b) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
    {
      ask: 'Determine the axial force in the left column.',
      pick: 'N1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedWholeHeight', value: (v, r) => 2 * r.N1 },
        { name: 'usedOnlyOuterColumns', value: (v, r) => (v.H * v.h) / (2 * (v.a + v.b)) },
        { name: 'usedDistanceOnce', value: (v, r) => (v.H * v.h) / (2 * r.x) },
        { name: 'gaveShareOfForce', value: (v, r) => v.H / 3 },
        { name: 'wholeHeightOuterColumns', value: (v, r) => (v.H * v.h) / (v.a + v.b) },
        { name: 'tookHalf', value: (v, r) => r.N1 / 2 },
        { name: 'gaveInnerColumn', value: (v, r) => Math.abs(r.N2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N1) >= 0.05 * Math.abs(r.N1),
    },
    {
      ask: 'Determine the shear in the left column.',
      pick: 'V1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedPortalMethod', value: (v, r) => v.H / 4 },
        { name: 'sharedEqually', value: (v, r) => v.H / 3 },
        { name: 'sharedByTotalWidth', value: (v, r) => (v.H * v.a) / (2 * (v.a + v.b)) },
        { name: 'usedHalfHeight', value: (v, r) => 2 * r.V1 },
        { name: 'usedHalfOfBay', value: (v, r) => r.V1 / 2 },
        { name: 'gaveMiddleColumn', value: (v, r) => r.V2 },
        { name: 'gaveAxialForce', value: (v, r) => r.N1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V1) >= 0.05 * Math.abs(r.V1),
    },
  ],

  solution: (v, r) => [
    `Centroid from the left column: (0 + ${v.a} + ${v.a + v.b})/3 = ${say(r.x)} m. The columns are ${g(r.x)}, ${g(Math.abs(v.a - r.x))} and ${g(v.a + v.b - r.x)} m from it.`,
    `Above the midheight the overturning moment is ${v.H}(${v.h / 2}) = ${g((v.H * v.h) / 2)} kN·m. The axial forces grow with the distance from the centroid: N₁ = ${g((v.H * v.h) / 2)}(${g(r.x)})/${g(((v.H * v.h) / 2) * (r.x / r.N1))} = ${say(r.N1)} kN, where the last divisor is the sum of the squares of the distances.`,
    `The left beam is cut at its middle, where its shear equals N₁. Moments about the left joint: V₁(${v.h / 2}) = ${g(r.N1)}(${v.a / 2}), so V₁ = ${say(r.V1)} kN.`,
  ],

  refs: ['Theory of structures: cantilever method for lateral loads'],

  // Hand-solved: 15.5/3 = 5.17; 120(5.1667)/46.167 = 13.4; 13.43(3)/2 = 20.1.
  reference_instance: { vars: { H: 60, h: 4, a: 6, b: 3.5 }, answers: ['5.17', '13.4', '20.1'] },

  status: 'verified',
  bank_version: null,
};
