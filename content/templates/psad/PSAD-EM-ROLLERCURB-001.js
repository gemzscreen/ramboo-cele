// PSAD-EM-ROLLERCURB-001 — lawn roller at a step: horizontal force, least force and its direction.
// Situation. Original scenario and wording (ROADMAP §3).
import { rollerCurb } from '../../../js/models/rollerCurb.js';
import { figRollerCurb } from '../../../js/figures/gatesAndStairs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-ROLLERCURB-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Lawn roller at a step: horizontal force, least force and its direction',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 1.2, max: 6, step: 0.2, unit: 'kN' },
    D: { min: 500, max: 1200, step: 50, unit: 'mm' },
    c: { min: 50, max: 150, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'the step is 8 to 20% of the diameter', test: (v) => v.c >= 0.08 * v.D && v.c <= 0.2 * v.D },
  ],

  stem: 'A lawn roller weighs {W} kN and has a diameter of {D} mm. It stands against a step {c} mm high, square to its path. A winch rope pulls at its axle to get it over the step. The edge of the step is rough enough, so the roller turns about it and does not slip.',

  figure: figRollerCurb,
  model: rollerCurb,
  live: null,

  items: [
    {
      ask: 'What horizontal force at the axle just starts to lift the roller off the ground?',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leastForce', value: (v, r) => r.Pm },
        { name: 'inverted', value: (v, r) => (v.W * r.y) / r.x },
        { name: 'byHeights', value: (v, r) => (v.W * v.c) / r.y },
        { name: 'fullRadius', value: (v, r) => (v.W * v.D) / 2 / r.x },
        { name: 'halfOnly', value: (v, r) => r.P / 2 },
        { name: 'radiusForArm', value: (v, r) => (v.W * v.D) / 2 / r.y },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'What is the least force at the axle that can do this?',
      pick: 'Pm', unit: 'kN', sig: 3,
      distractors: [
        { name: 'levelForce', value: (v, r) => r.P },
        { name: 'cosine', value: (v, r) => (v.W * 2 * r.y) / v.D },
        { name: 'stepRatio', value: (v, r) => (2 * v.W * v.c) / v.D },
        { name: 'atTheRim', value: (v, r) => r.Pm / 2 },
        { name: 'weight', value: (v, r) => v.W },
        { name: 'diameterForRadius', value: (v, r) => (v.W * r.x) / v.D * 1.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pm) >= 0.03 * r.Pm,
    },
    {
      ask: 'At what angle above the horizontal must this least force act?',
      pick: 'q', unit: '°', sig: 3,
      distractors: [
        { name: 'complement', value: (v, r) => 90 - r.q },
        { name: 'halfAngle', value: (v, r) => r.q / 2 },
        { name: 'arctanStep', value: (v, r) => (Math.atan((2 * v.c) / v.D) * 180) / Math.PI },
        { name: 'level', value: (v, r) => r.q * 1.5 },
        { name: 'arcsinStep', value: (v, r) => (Math.asin(v.c / r.x) * 180) / Math.PI },
        { name: 'fortyFive', value: (v, r) => 45 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `At that moment the ground no longer pushes, so only the pull, the weight and the edge act on the roller. The axle is ${g(v.D / 2)} − ${v.c} = ${g(r.y)} mm above the edge and √(${g(v.D / 2)}² − ${g(r.y)}²) = ${g(r.x)} mm behind it. Moments about the edge: P(${g(r.y)}) = ${v.W}(${g(r.x)}), so P = ${say(r.P)} kN.`,
    `The force is least when its arm about the edge is longest. The longest arm is the radius itself: P(${g(v.D / 2)}) = ${v.W}(${g(r.x)}), so P = ${say(r.Pm)} kN.`,
    `This force is square to the line from the edge to the axle. That line leans tan⁻¹(${g(r.x)}/${g(r.y)}) = ${say(r.q)}° from the vertical, so the force rises at the same angle above the horizontal. A larger roller of the same weight needs less force at the same step.`,
  ],

  refs: ['Engineering mechanics: three-force body, moments'],

  // Hand-solved: 3.75; 3; 36.9.
  reference_instance: { vars: { W: 5, D: 1000, c: 100 }, answers: ['3.75', '3.00', '36.9'] },

  status: 'verified',
  bank_version: null,
};
