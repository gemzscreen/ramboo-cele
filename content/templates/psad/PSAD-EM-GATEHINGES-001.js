// PSAD-EM-GATEHINGES-001 — farm gate on two hinges with a child on its end: horizontal force, resultant at the lower hinge, wheel under the end.
// Situation. Original scenario and wording (ROADMAP §3).
import { gateHinges } from '../../../js/models/gateHinges.js';
import { figGateHinges } from '../../../js/figures/gatesAndStairs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-GATEHINGES-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Farm gate on two hinges with a child on its end: horizontal force, resultant at the lower hinge, wheel under the end',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 400, max: 1200, step: 50, unit: 'N' },
    w: { min: 250, max: 500, step: 25, unit: 'N' },
    b: { min: 2.4, max: 4, step: 0.1, unit: 'm' },
    h: { min: 0.9, max: 1.5, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the gate is heavier than the child', test: (v) => v.W >= 1.3 * v.w },
  ],

  stem: 'A farm gate {b} m wide weighs {W} N, with its center of mass at the middle of its width. The width is measured from the line of the hinges. It hangs on two hinges, {h} m apart, one straight above the other. The upper hinge can only hold the gate sideways, so the lower one carries all of the weight. A child who weighs {w} N stands on the bottom rail right at the free end. The gate does not touch the ground.',

  figure: figGateHinges,
  model: gateHinges,
  live: null,

  items: [
    {
      ask: 'Determine the force at the upper hinge.',
      pick: 'H', unit: 'N', sig: 3,
      distractors: [
        { name: 'noChild', value: (v, r) => (v.W * v.b) / 2 / v.h },
        { name: 'weightAtEnd', value: (v, r) => ((v.W + v.w) * v.b) / v.h },
        { name: 'childInMiddle', value: (v, r) => ((v.W + v.w) * v.b) / 2 / v.h },
        { name: 'childOnly', value: (v, r) => (v.w * v.b) / v.h },
        { name: 'armsSwapped', value: (v, r) => ((v.W / 2 + v.w) * v.h) / v.b },
        { name: 'halfEach', value: (v, r) => r.H / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'Determine the resultant force at the lower hinge.',
      pick: 'B', unit: 'N', sig: 3,
      distractors: [
        { name: 'weightOnly', value: (v, r) => v.W + v.w },
        { name: 'levelOnly', value: (v, r) => r.H },
        { name: 'added', value: (v, r) => r.H + v.W + v.w },
        { name: 'halfWeight', value: (v, r) => Math.hypot(r.H, (v.W + v.w) / 2) },
        { name: 'gateOnly', value: (v, r) => Math.hypot(r.H, v.W) },
        { name: 'subtracted', value: (v, r) => Math.sqrt(Math.abs(r.H ** 2 - (v.W + v.w) ** 2)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.02 * r.B,
    },
    {
      ask: 'A spring wheel is put under the free end. How hard must it push up to halve the force at the upper hinge, with the child still there?',
      pick: 'F', unit: 'N', sig: 3,
      distractors: [
        { name: 'fullRelief', value: (v, r) => 2 * r.F },
        { name: 'halfOfWeights', value: (v, r) => (v.W + v.w) / 2 },
        { name: 'childOnly', value: (v, r) => v.w },
        { name: 'quarter', value: (v, r) => (v.W + v.w) / 4 },
        { name: 'halfGate', value: (v, r) => v.W / 2 },
        { name: 'halfForce', value: (v, r) => r.H / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `Take moments about the lower hinge: H(${v.h}) = ${v.W}(${g(v.b / 2)}) + ${v.w}(${v.b}) = ${g(r.M)} N·m, so H = ${say(r.H)} N. The upper hinge pulls the gate back toward the post.`,
    `The lower hinge pushes the gate away from the post with the same ${g(r.H)} N and carries ${v.W + v.w} N of weight. Together: √(${g(r.H)}² + ${v.W + v.w}²) = ${say(r.B)} N.`,
    `To halve H, the wheel must take away half of the moment: F(${v.b}) = ${g(r.M / 2)}, so F = ${say(r.F)} N. The distance between the hinges does not matter for this. Old gates sag because the upper hinge slowly pulls out of the post.`,
  ],

  refs: ['Engineering mechanics: equilibrium of a rigid body in a plane'],

  // Hand-solved: 1000; 1345; 300.
  reference_instance: { vars: { W: 600, w: 300, b: 3, h: 1.2 }, answers: ['1500', '1750', '300'] },

  status: 'verified',
  bank_version: null,
};
