// HGE-REL-UTUBE-001 — u-tube on the move: level difference under acceleration and rotation, limiting speed.
// Situation. Original scenario and wording (ROADMAP §3).
import { movingUTube } from '../../../js/models/movingUTube.js';
import { figUTube } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-REL-UTUBE-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.rotation-vessels',
  archetype: 'U-tube on the move: level difference under acceleration and rotation, limiting speed',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 0.2, max: 0.5, step: 0.05, unit: 'm' },
    y: { min: 0.2, max: 0.5, step: 0.05, unit: 'm' },
    a: { min: 1.5, max: 5, step: 0.5, unit: 'm/s²' },
    N: { min: 40, max: 100, step: 5, unit: 'rpm' },
  },
  constraints: [
    { rule: 'both legs keep at least a fifth of their water', test: (v) => { let r; try { r = movingUTube(v); } catch { return false; } return r.d1 <= 1600 * v.y && r.d2 <= 1600 * v.y; } },
    { rule: 'the rotation moves the levels by at least 60 mm', test: (v) => { let r; try { r = movingUTube(v); } catch { return false; } return r.d2 >= 60; } },
  ],

  stem: 'A U-tube of small bore has two upright legs that are {b} m apart, center to center, joined by a level tube. Both legs are open to the air and tall enough that nothing spills. At rest the water stands {y} m above the center line of the level tube in each leg. The tube is first moved along a straight level track, in the direction of its level tube, with a constant acceleration of {a} m/s². Later it is turned about the vertical axis of one leg at {N} rpm.',

  figure: figUTube,
  model: movingUTube,
  live: null,

  items: [
    {
      ask: 'Determine the difference between the two water levels while the tube is accelerated.',
      pick: 'd1', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveHalf', value: (v, r) => r.d1 / 2 },
        { name: 'addedToGravity', value: (v, r) => (1000 * v.a * v.b) / (9.81 + v.a) },
        { name: 'invertedRatio', value: (v, r) => (9810 * v.b) / v.a },
        { name: 'usedWaterDepth', value: (v, r) => (1000 * v.a * v.y) / 9.81 },
        { name: 'doubled', value: (v, r) => 2 * r.d1 },
      ],
    },
    {
      ask: 'Determine the difference between the two water levels while the tube turns.',
      pick: 'd2', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => 2 * r.d2 },
        { name: 'usedHalfDistance', value: (v, r) => r.d2 / 4 },
        { name: 'gaveHalf', value: (v, r) => r.d2 / 2 },
        { name: 'usedLinearTerm', value: (v, r) => (1000 * r.w * v.b) / 9.81 },
      ],
    },
    {
      ask: 'At what speed of rotation does the leg on the axis run empty, down to the center line of the level tube?',
      pick: 'Nmax', unit: 'rpm', sig: 3,
      distractors: [
        { name: 'usedOneDepth', value: (v, r) => r.Nmax / Math.SQRT2 },
        { name: 'usedHalfDistance', value: (v, r) => 2 * r.Nmax },
        { name: 'gaveRadians', value: (v, r) => r.wmax },
        { name: 'usedFourDepths', value: (v, r) => r.Nmax * Math.SQRT2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Under acceleration the free surfaces lie on one line with a slope of a/g = ${v.a}/9.81. Over ${v.b} m the levels differ by ${v.b}(${g(v.a / 9.81)}) = ${g(r.d1 / 1000)} m, or ${say(r.d1)} mm. The leg at the back is higher.`,
    `ω = 2π(${v.N})/60 = ${g(r.w)} rad/s. About the axis the surfaces lie on the parabola y = ω²x²/(2g).`,
    `One leg is on the axis and the other at x = ${v.b} m: (${g(r.w)} × ${v.b})²/19.62 = ${g(r.d2 / 1000)} m, or ${say(r.d2)} mm.`,
    `The water that leaves the leg on the axis goes into the other leg. When the first is empty the other holds 2(${v.y}) = ${g(2 * v.y)} m.`,
    `ω²(${v.b})²/19.62 = ${g(2 * v.y)}, so ω = ${g(r.wmax)} rad/s = ${say(r.Nmax)} rpm.`,
  ],

  refs: ['Relative equilibrium: tan θ = a/g under level acceleration', 'Rotation about a vertical axis: y = ω²x²/(2g)'],

  // Hand-solved: 3(0.3)/9.81 = 0.09174; (8.3776 × 0.3)²/19.62 = 0.3219; √(19.62 × 0.6)/0.3 = 11.437 rad/s = 109.2 rpm.
  reference_instance: { vars: { b: 0.3, y: 0.3, a: 3, N: 80 }, answers: ['91.7', '322', '109'] },

  status: 'verified',
  bank_version: null,
};
