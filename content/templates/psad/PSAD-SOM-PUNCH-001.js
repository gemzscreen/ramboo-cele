// PSAD-SOM-PUNCH-001 — hole punched through a steel plate: force, stress in the punch, smallest hole.
// Situation. Original scenario and wording (ROADMAP §3).
import { punchedHole } from '../../../js/models/punchedHole.js';
import { figPunch } from '../../../js/figures/liftsAndGussets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-PUNCH-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Hole punched through a steel plate: force, stress in the punch, smallest hole',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    D: { min: 16, max: 34, step: 2, unit: 'mm' },
    t: { min: 5, max: 14, step: 1, unit: 'mm' },
    ts: { min: 300, max: 420, step: 10, unit: 'MPa' },
    sp: { min: 1400, max: 2000, step: 50, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the punch is safe and the smallest hole is a real one', test: (v) => { let r; try { r = punchedHole(v); } catch { return false; } return r.s <= 0.8 * v.sp && r.s >= 0.25 * v.sp && r.Dm >= 4; } },
  ],

  stem: 'A machine punches round bolt holes of {D} mm through a steel plate {t} mm thick. The plate fails in shear at {ts} MPa. The compression in the solid round punch may not exceed {sp} MPa. Take the hole as large as the punch.',

  figure: figPunch,
  model: punchedHole,
  live: null,

  items: [
    {
      ask: 'Determine the force that the punch needs.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedHoleArea', value: (v, r) => (Math.PI * v.D * v.D * v.ts) / 4000 },
        { name: 'usedRadius', value: (v, r) => r.F / 2 },
        { name: 'usedSquare', value: (v, r) => (4 * v.D * v.t * v.ts) / 1000 },
        { name: 'leftOutPi', value: (v, r) => (v.D * v.t * v.ts) / 1000 },
        { name: 'bothSides', value: (v, r) => 2 * r.F },
        { name: 'usedDoubleShear', value: (v, r) => (2 * v.D * v.t * v.ts) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the compression in the punch.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedShearArea', value: (v, r) => v.ts },
        { name: 'usedRadiusAsDiameter', value: (v, r) => 4 * r.s },
        { name: 'squarePunch', value: (v, r) => (Math.PI * r.s) / 4 },
        { name: 'usedHalf', value: (v, r) => r.s / 2 },
        { name: 'leftOutFour', value: (v, r) => r.s / 4 },
        { name: 'usedTwice', value: (v, r) => 2 * r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'What is the smallest hole that may be punched through this plate?',
      pick: 'Dm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedThickness', value: (v, r) => v.t },
        { name: 'usedTwo', value: (v, r) => r.Dm / 2 },
        { name: 'leftOutFour', value: (v, r) => r.Dm / 4 },
        { name: 'leftOutFourTimesPi', value: (v, r) => (Math.PI * v.t * v.ts) / v.sp },
        { name: 'usedThisHole', value: (v, r) => (v.D * v.ts) / v.sp },
        { name: 'twice', value: (v, r) => 2 * r.Dm },
        { name: 'usedRoot', value: (v, r) => Math.sqrt(r.Dm * v.D) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Dm) >= 0.03 * r.Dm,
    },
  ],

  solution: (v, r) => [
    `The plate shears along the wall of the hole, a cylinder with an area of π(${v.D})(${v.t}) = ${g(Math.PI * v.D * v.t)} mm². F = ${g(Math.PI * v.D * v.t)}(${v.ts})/1000 = ${say(r.F)} kN.`,
    `The punch has an area of π(${v.D})²/4 = ${g((Math.PI * v.D * v.D) / 4)} mm². Its stress is ${g(1000 * r.F)}/${g((Math.PI * v.D * v.D) / 4)} = ${say(r.s)} MPa.`,
    `At the limit πD(${v.t})(${v.ts}) = (πD²/4)(${v.sp}), so D = 4(${v.t})(${v.ts})/${v.sp} = ${say(r.Dm)} mm. Smaller holes in this plate must be drilled.`,
  ],

  refs: ['Strength of materials: direct shear and compression'],

  // Hand-solved: 70π = 220; 700; 8.75.
  reference_instance: { vars: { D: 20, t: 10, ts: 350, sp: 1600 }, answers: ['220', '700', '8.75'] },

  status: 'verified',
  bank_version: null,
};
