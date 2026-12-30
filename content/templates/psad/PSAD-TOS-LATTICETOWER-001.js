// PSAD-TOS-LATTICETOWER-001 — square lattice tower pushed at its top: uplift of a leg, force in a diagonal, concrete to hold the leg down.
// Situation. Original scenario and wording (ROADMAP §3).
import { latticeTower } from '../../../js/models/latticeTower.js';
import { figLatticeTower } from '../../../js/figures/gearsAndTowers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-LATTICETOWER-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.trusses',
  archetype: 'Square lattice tower pushed at its top: uplift of a leg, force in a diagonal, concrete to hold the leg down',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    F: { min: 3, max: 15, step: 0.5, unit: 'kN' },
    h: { min: 10, max: 30, step: 1, unit: 'm' },
    b: { min: 1, max: 2.5, step: 0.1, unit: 'm' },
    a: { min: 1, max: 2, step: 0.1, unit: 'm' },
    G: { min: 10, max: 50, step: 1, unit: 'kN' },
    s: { min: 1.3, max: 2, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'a slender tower', test: (v) => v.h >= 7 * v.b && v.h <= 14 * v.b },
    { rule: 'panels of a common shape', test: (v) => v.a >= 0.6 * v.b && v.a <= 1.2 * v.b },
    { rule: 'whole panels', test: (v) => Math.abs(v.h / v.a - Math.round(v.h / v.a)) < 1e-6 },
    { rule: 'a block that is not deeper than twice its side', test: (v) => { let r; try { r = latticeTower(v); } catch { return false; } return r.V <= 2 * v.b ** 3; } },
    { rule: 'a leg that is pulled up', test: (v) => { let r; try { r = latticeTower(v); } catch { return false; } return r.U >= 8; } },
  ],

  stem: 'A lattice tower for lights has four legs that stand upright at the corners of a square with sides of {b} m. It is {h} m high. The wind pushes with {F} kN at the top, at a right angle to one face. The tower weighs {G} kN. The two faces parallel to the wind carry it in equal parts. In each panel of a face, one diagonal works in tension. The panels are {a} m high.',

  figure: figLatticeTower,
  model: latticeTower,
  live: null,

  items: [
    {
      ask: 'What uplift acts on the foundation of each windward leg?',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'weightLeftOut', value: (v, r) => (v.F * v.h) / (2 * v.b) },
        { name: 'oneLegForAll', value: (v, r) => (v.F * v.h) / v.b - v.G / 4 },
        { name: 'fourLegs', value: (v, r) => (v.F * v.h) / (4 * v.b) },
        { name: 'halfWeight', value: (v, r) => (v.F * v.h) / (2 * v.b) - v.G / 2 },
        { name: 'weightAdded', value: (v, r) => (v.F * v.h) / (2 * v.b) + v.G / 4 },
        { name: 'wholeWeight', value: (v, r) => (v.F * v.h) / (2 * v.b) - v.G },
        { name: 'half', value: (v, r) => r.U / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
    {
      ask: 'What is the tension in a diagonal?',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'oneFace', value: (v, r) => 2 * r.T },
        { name: 'fourFaces', value: (v, r) => r.T / 2 },
        { name: 'horizontalOnly', value: (v, r) => v.F / 2 },
        { name: 'slopeTurned', value: (v, r) => (v.F * Math.hypot(v.a, v.b)) / (2 * v.a) },
        { name: 'wrongSide', value: (v, r) => (v.F * v.b) / (2 * Math.hypot(v.a, v.b)) },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'How much concrete does each windward leg need, if its foundation must weigh {s} times the uplift? Concrete weighs 24 kN/m³. Neglect the soil.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'noSafety', value: (v, r) => r.U / 24 },
        { name: 'weightLeftOut', value: (v, r) => (v.s * v.F * v.h) / (48 * v.b) },
        { name: 'safetyTwice', value: (v, r) => (v.s * v.s * r.U) / 24 },
        { name: 'half', value: (v, r) => r.V / 2 },
        { name: 'double', value: (v, r) => 2 * r.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `The wind turns the tower over with ${v.F}(${v.h}) = ${g(v.F * v.h)} kN·m. Two windward legs and two leeward legs, ${v.b} m apart, resist: ${g(v.F * v.h)}/[2(${v.b})] = ${g((v.F * v.h) / (2 * v.b))} kN for each leg. The weight presses each leg with ${v.G}/4 = ${g(v.G / 4)} kN. Uplift: ${g((v.F * v.h) / (2 * v.b))} − ${g(v.G / 4)} = ${say(r.U)} kN.`,
    `The legs are upright, so only the diagonals carry the shear. One face takes ${g(v.F / 2)} kN. A diagonal is √(${v.a}² + ${v.b}²) = ${g(Math.hypot(v.a, v.b))} m long, so T = ${g(v.F / 2)}(${g(Math.hypot(v.a, v.b))}/${v.b}) = ${say(r.T)} kN. It is the same in all panels.`,
    `Weight needed: ${v.s}(${g(r.U)}) = ${g(v.s * r.U)} kN. V = ${g(v.s * r.U)}/24 = ${say(r.V)} m³. The wind can come from any side, so all four legs get the same foundation. Wind along the diagonal of the square pulls harder on one leg, and it must be checked too.`,
  ],

  refs: ['Theory of structures: method of sections'],

  // Hand-solved: 108/3 - 6 = 30; 3(1.920937)/1.5 = 3.84187; 48/24 = 2.
  reference_instance: { vars: { F: 6, h: 18, b: 1.5, a: 1.2, G: 24, s: 1.6 }, answers: ['30.0', '3.84', '2.00'] },

  status: 'verified',
  bank_version: null,
};
