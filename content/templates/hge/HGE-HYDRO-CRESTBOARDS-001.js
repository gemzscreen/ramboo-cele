// HGE-HYDRO-CRESTBOARDS-001 — boards on the crest of a dam held by steel pipes: push on a pipe, moment, water level at which the pipes bend.
// Situation. Original scenario and wording (ROADMAP §3).
import { crestBoards } from '../../../js/models/crestBoards.js';
import { figCrestBoards } from '../../../js/figures/ponds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-CRESTBOARDS-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Boards on the crest of a dam held by steel pipes: push on a pipe, moment, water level at which the pipes bend',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    y: { min: 0.6, max: 1.5, step: 0.1, unit: 'm' },
    s: { min: 0.8, max: 2, step: 0.1, unit: 'm' },
    M: { min: 1, max: 14, step: 0.2, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'the pipes give way in a flood', test: (v) => { let r; try { r = crestBoards(v); } catch { return false; } return r.x >= 0.1 && r.x <= 0.6; } },
  ],

  stem: 'In the dry season the water of a small dam is raised by upright boards on its crest. The boards are {y} m high. They lean against steel pipes that are fixed in the crest, {s} m apart. A pipe bends over when the moment at the crest reaches {M} kN·m. In a flood the water may rise above the top of the boards and flow over them. Take the pressure on the boards as in water at rest, and neglect the water on the dry side. The unit weight of water is 9.81 kN/m³.',

  figure: figCrestBoards,
  model: crestBoards,
  live: null,

  items: [
    {
      ask: 'Determine the push of the water on one pipe when the water stands at the top of the boards.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noHalf', value: (v, r) => 2 * r.F },
        { name: 'oneMeter', value: (v, r) => r.F / v.s },
        { name: 'noSquare', value: (v, r) => (9.81 * v.s * v.y) / 2 },
        { name: 'third', value: (v, r) => (2 * r.F) / 3 },
        { name: 'squareOfDistance', value: (v, r) => (9.81 * v.y * v.s * v.s) / 2 },
        { name: 'twoSides', value: (v, r) => 4 * r.F },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the moment in the pipe at the crest at this water level.',
      pick: 'm', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'halfHeight', value: (v, r) => (r.F * v.y) / 2 },
        { name: 'twoThirds', value: (v, r) => (2 * r.F * v.y) / 3 },
        { name: 'fullHeight', value: (v, r) => r.F * v.y },
        { name: 'oneMeter', value: (v, r) => r.m / v.s },
        { name: 'quarter', value: (v, r) => (r.F * v.y) / 4 },
        { name: 'sixth', value: (v, r) => r.m / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.m) >= 0.03 * r.m,
    },
    {
      ask: 'How high must the water stand above the top of the boards to bend the pipes over?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'fromCrest', value: (v, r) => v.y + r.x },
        { name: 'triangleOnly', value: (v, r) => v.y * (Math.cbrt(v.M / r.m) - 1) },
        { name: 'allMoment', value: (v, r) => v.M / r.F },
        { name: 'noArm', value: (v, r) => (v.M - r.m) / (2 * r.F) },
        { name: 'proportion', value: (v, r) => v.y * (v.M / r.m - 1) },
        { name: 'twice', value: (v, r) => 2 * r.x },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.05 * r.x,
    },
  ],

  solution: (v, r) => [
    `F = 9.81(${v.y})²(${v.s})/2 = ${say(r.F)} kN.`,
    `It acts at one third of the height: ${g(r.F)}(${v.y})/3 = ${say(r.m)} kN·m.`,
    `Water that stands x higher adds the same pressure 9.81x over the whole height of the boards. Its moment is 9.81x(${v.y})(${v.s})(${v.y}/2) = ${g(r.F)}x. So x = (${v.M} − ${g(r.m)})/${g(r.F)} = ${say(r.x)} m. The pipes are made weak on purpose: they give way before the flood becomes too high for the dam.`,
  ],

  refs: ['Hydrostatics: forces on plane surfaces, moments'],

  // Hand-solved: 1.2 m, 1.5 m, 6 kN m: 10.59; 4.238; 0.1663.
  reference_instance: { vars: { y: 1.2, s: 1.5, M: 6 }, answers: ['10.6', '4.24', '0.166'] },

  status: 'verified',
  bank_version: null,
};
