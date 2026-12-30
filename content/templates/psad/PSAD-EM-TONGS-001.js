// PSAD-EM-TONGS-001 — tongs that lift a concrete block: force in a chain, push of a jaw, friction needed.
// Situation. Original scenario and wording (ROADMAP §3).
import { liftingTongs } from '../../../js/models/liftingTongs.js';
import { figTongs } from '../../../js/figures/pipesAndHangers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-TONGS-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Tongs that lift a concrete block: force in a chain, push of a jaw, friction needed',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 2, max: 20, step: 0.5, unit: 'kN' },
    a: { min: 0.2, max: 0.5, step: 0.05, unit: 'm' },
    c: { min: 0.1, max: 0.35, step: 0.05, unit: 'm' },
    h: { min: 0.25, max: 0.5, step: 0.05, unit: 'm' },
    d: { min: 0.3, max: 0.7, step: 0.05, unit: 'm' },
    q: { min: 30, max: 55, step: 5, unit: '°' },
  },
  constraints: [
    { rule: 'the block is narrower than the top', test: (v) => v.W <= 60 * v.c && v.c <= v.a && v.a / v.h <= 1.6 && v.a / v.h >= 0.5 && v.c / v.d >= 0.25 },
    { rule: 'the friction needed is common for rough pads', test: (v) => { let r; try { r = liftingTongs(v); } catch { return false; } return r.mu >= 0.3 && r.mu <= 0.7; } },
    { rule: 'the chain angle is not 45°', test: (v) => v.q !== 45 },
  ],

  stem: 'A crane lifts a concrete block of {W} kN with a pair of tongs. Two equal arms cross at a pin on the center line. The two upper ends are each {a} m from the center line and {h} m above the pin. They hang from the crane hook on two chains, each {q}° from the vertical. The jaws press on the vertical sides of the block {d} m below the pin, each {c} m from the center line. Neglect the weight of the tongs.',

  figure: figTongs,
  model: liftingTongs,
  live: null,

  items: [
    {
      ask: 'Determine the tension in each chain.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'oneChain', value: (v, r) => v.W / Math.cos((v.q * Math.PI) / 180) },
        { name: 'usedSine', value: (v, r) => v.W / (2 * Math.sin((v.q * Math.PI) / 180)) },
        { name: 'halfWeight', value: (v, r) => v.W / 2 },
        { name: 'multiplied', value: (v, r) => (v.W * Math.cos((v.q * Math.PI) / 180)) / 2 },
        { name: 'sidePart', value: (v, r) => r.H },
        { name: 'usedTangent', value: (v, r) => (v.W * Math.tan((v.q * Math.PI) / 180)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'With what horizontal force does each jaw press on the block?',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'chainSideOnly', value: (v, r) => (r.H * v.h) / v.d },
        { name: 'verticalOnly', value: (v, r) => (v.W * (v.a + v.c)) / (2 * v.d) },
        { name: 'forgotFriction', value: (v, r) => ((v.W * v.a) / 2 + r.H * v.h) / v.d },
        { name: 'oppositeFriction', value: (v, r) => ((v.W * (v.a - v.c)) / 2 + r.H * v.h) / v.d },
        { name: 'wholeWeight', value: (v, r) => (v.W * (v.a + v.c) + r.H * v.h) / v.d },
        { name: 'sidePart', value: (v, r) => r.H },
        { name: 'tensionAsSidePart', value: (v, r) => ((v.W * (v.a + v.c)) / 2 + r.T * v.h) / v.d },
        { name: 'usedTension', value: (v, r) => (r.T * v.h) / v.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
    {
      ask: 'What is the least coefficient of friction between the jaws and the block that keeps it from slipping?',
      pick: 'mu', unit: '', sig: 3,
      distractors: [
        { name: 'wholeWeight', value: (v, r) => v.W / r.N },
        { name: 'inverted', value: (v, r) => r.N / v.W },
        { name: 'usedTension', value: (v, r) => v.W / (2 * r.T) },
        { name: 'tensionAsSidePart', value: (v, r) => (v.W * v.d) / (v.W * (v.a + v.c) + 2 * r.T * v.h) },
        { name: 'allWeightOnArm', value: (v, r) => (v.W * v.d) / (2 * (v.W * (v.a + v.c) + r.H * v.h)) },
        { name: 'chainSideOnly', value: (v, r) => (v.W * v.d) / (2 * r.H * v.h) },
        { name: 'verticalOnly', value: (v, r) => v.d / (v.a + v.c) },
        { name: 'forgotFriction', value: (v, r) => (v.W * v.d) / (v.W * v.a + 2 * r.H * v.h) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.mu) >= 0.03 * r.mu,
    },
  ],

  solution: (v, r) => [
    `The two chains carry the weight together: 2T cos ${v.q}° = ${v.W}, so T = ${say(r.T)} kN. The side part of each pull is H = (${v.W}/2) tan ${v.q}° = ${g(r.H)} kN, toward the center line.`,
    `The block pushes each jaw outward with N and hangs on it with W/2 = ${v.W / 2} kN. Take moments about the pin on one arm. The upper end is ${v.a} m on one side of the center line, and the jaw is ${v.c} m on the other side, so both vertical forces turn the arm the same way: N(${v.d}) = ${v.W / 2}(${v.a} + ${v.c}) + ${g(r.H)}(${v.h}). N = ${say(r.N)} kN.`,
    `μ = (W/2)/N = ${v.W / 2}/${g(r.N)} = ${say(r.mu)}. The weight cancels out. The jaws press harder on a heavier block, so the coefficient needed stays the same.`,
  ],

  refs: ['Engineering mechanics: frames and machines, dry friction'],

  // Hand-solved: 10 kN, 40 deg: T = 5/cos 40 = 6.527; H = 4.1955; N = (5(0.5) + 4.1955(0.4))/0.5 = 8.3564; 5/8.3564.
  reference_instance: { vars: { W: 10, a: 0.3, c: 0.2, h: 0.4, d: 0.5, q: 40 }, answers: ['6.53', '8.36', '0.598'] },

  status: 'verified',
  bank_version: null,
};
