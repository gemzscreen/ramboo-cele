// PSAD-EM-CABLES-001 — load on two cables: pull in each cable, largest load for a given strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoCables } from '../../../js/models/twoCables.js';
import { figTwoCables } from '../../../js/figures/trussesAndTires.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-CABLES-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Load on two cables: pull in each cable, largest load for a given strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    W: { min: 6, max: 30, step: 1, unit: 'kN' },
    a: { min: 20, max: 45, step: 5, unit: '°' },
    b: { min: 40, max: 70, step: 5, unit: '°' },
    c: { min: 20, max: 60, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the right cable is the steeper one', test: (v) => v.b - v.a >= 10 },
    { rule: 'the cables hold the load', test: (v) => { let r; try { r = twoCables(v); } catch { return false; } return r.Wm >= 1.15 * v.W && r.Wm <= 5 * v.W; } },
  ],

  stem: 'A load of {W} kN hangs at rest from a ring. Two cables hold the ring to the ceiling. The left cable makes an angle of {a}° with the horizontal and the right one {b}°.',

  figure: figTwoCables,
  model: twoCables,
  live: null,

  items: [
    {
      ask: 'Determine the pull in the left cable.',
      pick: 'T1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveRight', value: (v, r) => r.T2 },
        { name: 'usedHalf', value: (v, r) => v.W / 2 },
        { name: 'usedOwnSine', value: (v, r) => v.W / (2 * Math.sin((v.a * Math.PI) / 180)) },
        { name: 'usedSineOfRight', value: (v, r) => (v.W * Math.sin((v.b * Math.PI) / 180)) / Math.sin(((v.a + v.b) * Math.PI) / 180) },
        { name: 'usedCosineOnly', value: (v, r) => v.W * Math.cos((v.a * Math.PI) / 180) },
        { name: 'usedSineOnly', value: (v, r) => v.W * Math.sin((v.a * Math.PI) / 180) },
        { name: 'usedCosineOfRight', value: (v, r) => v.W * Math.cos((v.b * Math.PI) / 180) },
        { name: 'usedWholeLoad', value: (v, r) => v.W / Math.sin((v.a * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T1) >= 0.05 * Math.abs(r.T1),
    },
    {
      ask: 'Determine the pull in the right cable.',
      pick: 'T2', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveLeft', value: (v, r) => r.T1 },
        { name: 'usedOwnSine', value: (v, r) => v.W / (2 * Math.sin((v.b * Math.PI) / 180)) },
        { name: 'usedWholeLoad', value: (v, r) => v.W / Math.sin((v.b * Math.PI) / 180) },
        { name: 'usedSineOfLeft', value: (v, r) => (v.W * Math.sin((v.a * Math.PI) / 180)) / Math.sin(((v.a + v.b) * Math.PI) / 180) },
        { name: 'usedSineOnly', value: (v, r) => v.W * Math.sin((v.b * Math.PI) / 180) },
        { name: 'subtractedPulls', value: (v, r) => Math.abs(v.W - r.T1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T2) >= 0.05 * Math.abs(r.T2),
    },
    {
      ask: 'Each cable can carry {c} kN. Determine the largest load that may hang from the ring.',
      pick: 'Wm', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedOtherCable', value: (v, r) => (v.W * v.c) / Math.min(r.T1, r.T2) },
        { name: 'addedBoth', value: (v, r) => 2 * v.c },
        { name: 'usedSumOfUprightParts', value: (v, r) => v.c * (Math.sin((v.a * Math.PI) / 180) + Math.sin((v.b * Math.PI) / 180)) },
        { name: 'gaveStrength', value: (v, r) => v.c },
        { name: 'usedOneUprightPart', value: (v, r) => v.c * Math.sin((v.b * Math.PI) / 180) },
        { name: 'usedMeanPull', value: (v, r) => (2 * v.W * v.c) / (r.T1 + r.T2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Wm) >= 0.03 * r.Wm,
    },
  ],

  solution: (v, r) => [
    `Three forces meet at the ring, so the law of sines holds: T<sub>1</sub>/cos ${v.b}° = T<sub>2</sub>/cos ${v.a}° = W/sin(${v.a}° + ${v.b}°). T<sub>1</sub> = ${v.W} cos ${v.b}°/sin ${v.a + v.b}° = ${say(r.T1)} kN.`,
    `T<sub>2</sub> = ${v.W} cos ${v.a}°/sin ${v.a + v.b}° = ${say(r.T2)} kN. The steeper cable carries more.`,
    `The right cable reaches its strength first: W = ${v.W}(${v.c}/${g(r.T2)}) = ${say(r.Wm)} kN.`,
  ],

  refs: ['Statics: concurrent forces in a plane'],

  // Hand-solved: 7.32; 8.97; 20/0.896575 = 22.3.
  reference_instance: { vars: { W: 10, a: 30, b: 45, c: 20 }, answers: ['7.32', '8.97', '22.3'] },

  status: 'verified',
  bank_version: null,
};
