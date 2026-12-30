// PSAD-TOS-BRACEDFRAME-001 — pinned frame with one brace: force in the brace, force in the far column, sideways movement.
// Situation. Original scenario and wording (ROADMAP §3).
import { bracedDrift } from '../../../js/models/bracedDrift.js';
import { figBracedFrame } from '../../../js/figures/bracesAndBrakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-BRACEDFRAME-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.energy-deflections',
  archetype: 'Pinned frame with one brace: force in the brace, force in the far column, sideways movement',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 40, max: 160, step: 10, unit: 'kN' },
    b: { min: 4, max: 8, step: 0.5, unit: 'm' },
    h: { min: 3, max: 5, step: 0.5, unit: 'm' },
    A: { min: 800, max: 3000, step: 100, unit: 'mm²' },
  },
  constraints: [
    { rule: 'the brace works at 30 to 140 MPa', test: (v) => { let r; try { r = bracedDrift(v); } catch { return false; } return r.F / v.A >= 0.03 && r.F / v.A <= 0.14; } },
    { rule: 'bay and height differ', test: (v) => v.b >= v.h + 0.5 },
  ],

  stem: 'A steel frame has one bay of {b} m and one story of {h} m, and all its joints are pins. One brace runs from the foot of the left column to the top of the right column, and its area is {A} mm². A level force of {H} kN pushes on the top of the left column to the right. E = 200 GPa. The columns and the beam are so stiff that only the brace changes its length.',

  figure: figBracedFrame,
  model: bracedDrift,
  live: null,

  items: [
    {
      ask: 'Determine the pull in the brace.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedHeight', value: (v, r) => (v.H * r.s) / v.h },
        { name: 'gaveForce', value: (v, r) => v.H },
        { name: 'multipliedByCosine', value: (v, r) => (v.H * v.b) / r.s },
        { name: 'halved', value: (v, r) => r.F / 2 },
        { name: 'gaveUpright', value: (v, r) => r.C },
        { name: 'addedParts', value: (v, r) => v.H + r.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the compression in the right column.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveForce', value: (v, r) => v.H },
        { name: 'inverted', value: (v, r) => (v.H * v.b) / v.h },
        { name: 'halved', value: (v, r) => r.C / 2 },
        { name: 'gaveBrace', value: (v, r) => r.F },
        { name: 'usedSine', value: (v, r) => (v.H * v.h) / r.s },
        { name: 'doubled', value: (v, r) => 2 * r.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
    {
      ask: 'How far does the top of the frame move to the side?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveStretch', value: (v, r) => r.e },
        { name: 'multipliedByCosine', value: (v, r) => (r.e * v.b) / r.s },
        { name: 'usedHeight', value: (v, r) => (r.e * r.s) / v.h },
        { name: 'usedForceOnly', value: (v, r) => (5 * v.H * r.s) / v.A },
        { name: 'usedBay', value: (v, r) => (5 * r.F * v.b) / v.A },
        { name: 'halved', value: (v, r) => r.y / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `The brace is √(${v.b}² + ${v.h}²) = ${g(r.s)} m long. Its level part must balance the force: F = ${v.H}(${g(r.s)})/${v.b} = ${say(r.F)} kN.`,
    `At the top of the right column the upright part of the brace, ${g(r.F)}(${v.h}/${g(r.s)}), pulls down: ${say(r.C)} kN of compression. The same follows from moments about the left foot.`,
    `The brace stretches by FL/(AE) = ${g(1000 * r.F)}(${g(1000 * r.s)})/(${v.A} × 200000) = ${g(r.e)} mm. The work of the force equals the energy in the brace: ${v.H}y = ${g(r.F)}(${g(r.e)}), so y = ${say(r.y)} mm. The movement is larger than the stretch because the brace slopes.`,
  ],

  refs: ['Theory of structures: virtual work, braced frames'],

  // Hand-solved: 120; 66.7; 3.47.
  reference_instance: { vars: { H: 100, b: 6, h: 4, A: 1500 }, answers: ['120', '66.7', '3.47'] },

  status: 'verified',
  bank_version: null,
};
