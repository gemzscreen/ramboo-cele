// HGE-HYDRO-TWOLOOPS-001 — open manometer with two mercury loops: pressure at a point, pressure in the pipe, height of water.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoLoopGauge } from '../../../js/models/twoLoopGauge.js';
import { figTwoLoopGauge } from '../../../js/figures/sealsAndCanals.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TWOLOOPS-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Open manometer with two mercury loops: pressure at a point, pressure in the pipe, height of water',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h1: { min: 0.2, max: 0.5, step: 0.02, unit: 'm' },
    h2: { min: 0.22, max: 0.56, step: 0.02, unit: 'm' },
    a: { min: 0.4, max: 1, step: 0.05, unit: 'm' },
    c: { min: 0.1, max: 0.35, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the two loops differ', test: (v) => Math.abs(v.h1 - v.h2) >= 0.05 },
  ],

  stem: 'Pipe A carries water. Its pressure is measured with a tube that has two loops of mercury, with water between them and in the leg of the pipe. Mercury level 1 is {a} m below the center of the pipe, and level 2 is {h1} m above level 1. Level 3 is {c} m below level 2, and level 4 is {h2} m above level 3 and open to the air. Mercury has a specific gravity of 13.6. Take water at 9.81 kN/m³.',

  figure: figTwoLoopGauge,
  model: twoLoopGauge,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure at level 3.',
      pick: 'p1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedWater', value: (v, r) => 9.81 * v.h2 },
        { name: 'usedFirstLoop', value: (v, r) => 13.6 * 9.81 * v.h1 },
        { name: 'usedBothLoops', value: (v, r) => 13.6 * 9.81 * (v.h1 + v.h2) },
        { name: 'addedWater', value: (v, r) => r.p1 + 9.81 * v.c },
        { name: 'usedDifferenceOfGravities', value: (v, r) => 12.6 * 9.81 * v.h2 },
        { name: 'usedHeightWithWater', value: (v, r) => 13.6 * 9.81 * (v.h2 + v.c) },
        { name: 'halvedIt', value: (v, r) => r.p1 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p1) >= 0.05 * Math.abs(r.p1),
    },
    {
      ask: 'Determine the gauge pressure at the center of pipe A.',
      pick: 'pA', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutPipeLeg', value: (v, r) => r.p3 },
        { name: 'addedPipeLeg', value: (v, r) => r.p3 + 9.81 * v.a },
        { name: 'leftOutFirstLoop', value: (v, r) => r.p2 - 9.81 * v.a },
        { name: 'subtractedFirstLoop', value: (v, r) => Math.abs(r.p2 - 13.6 * 9.81 * v.h1) },
        { name: 'leftOutOpenLoop', value: (v, r) => 13.6 * 9.81 * v.h1 - 9.81 * v.a },
        { name: 'usedDifferenceOfGravities', value: (v, r) => 12.6 * 9.81 * (v.h1 + v.h2) - 9.81 * v.a },
        { name: 'addedAllWater', value: (v, r) => r.p3 + 9.81 * (v.a + 2 * v.c) },
      ],
      valid: (x, v, r) => x > 5 && Math.abs(x - r.pA) >= 0.04 * r.pA,
    },
    {
      ask: 'How high above the center of pipe A would water stand in an open tube?',
      pick: 'hw', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveMercury', value: (v, r) => r.hw / 13.6 },
        { name: 'usedLevelOne', value: (v, r) => r.p3 / 9.81 },
        { name: 'usedLevelThree', value: (v, r) => r.p1 / 9.81 },
        { name: 'gaveMercuryHeights', value: (v, r) => 13.6 * v.h1 },
        { name: 'addedAtmosphere', value: (v, r) => r.hw + 10.33 },
        { name: 'addedLegs', value: (v, r) => 13.6 * (v.h1 + v.h2) + v.a + v.c },
      ],
      valid: (x, v, r) => x > 0.2 && Math.abs(x - r.hw) >= 0.04 * r.hw,
    },
  ],

  solution: (v, r) => [
    `Level 4 is open, so its gauge pressure is zero. Level 3 lies ${v.h2} m below it, through mercury: 13.6(9.81)(${v.h2}) = ${say(r.p1)} kPa.`,
    `Go up ${v.c} m through water to level 2: ${g(r.p1)} − 9.81(${v.c}) = ${g(r.p2)} kPa. Go down ${v.h1} m through mercury to level 1: ${g(r.p2)} + 13.6(9.81)(${v.h1}) = ${g(r.p3)} kPa. Go up ${v.a} m through water to the pipe: ${g(r.p3)} − 9.81(${v.a}) = ${say(r.pA)} kPa.`,
    `Height of water: ${g(r.pA)}/9.81 = ${say(r.hw)} m.`,
  ],

  refs: ['Hydrostatics: manometers'],

  // Hand-solved: 53.4; 85.5; 8.72.
  reference_instance: { vars: { h1: 0.3, h2: 0.4, a: 0.6, c: 0.2 }, answers: ['53.4', '85.5', '8.72'] },

  status: 'verified',
  bank_version: null,
};
