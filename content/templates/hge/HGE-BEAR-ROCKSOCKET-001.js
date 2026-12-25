// HGE-BEAR-ROCKSOCKET-001 — drilled pile with a socket in rock: load carried by the sides, pressure on the base, socket that needs no base.
// Situation. Original scenario and wording (ROADMAP §3).
import { rockSocket } from '../../../js/models/rockSocket.js';
import { figRockSocket } from '../../../js/figures/barriersAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-ROCKSOCKET-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Drilled pile with a socket in rock: load carried by the sides, pressure on the base, socket that needs no base',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 2000, max: 9000, step: 250, unit: 'kN' },
    D: { min: 0.8, max: 1.6, step: 0.1, unit: 'm' },
    l: { min: 1.5, max: 6, step: 0.25, unit: 'm' },
    f: { min: 250, max: 800, step: 50, unit: 'kPa' },
  },
  constraints: [
    { rule: 'sides that carry the larger part, not all', test: (v) => { let r; try { r = rockSocket(v); } catch { return false; } return r.R >= 0.45 * v.P && r.R <= 0.92 * v.P; } },
    { rule: 'a load that the concrete can carry', test: (v) => (4 * v.P) / (Math.PI * v.D * v.D) <= 8500 },
    { rule: 'a pressure for sound rock', test: (v) => { let r; try { r = rockSocket(v); } catch { return false; } return r.p <= 6000; } },
    { rule: 'a common socket', test: (v) => v.l <= 5 * v.D },
  ],

  stem: 'A drilled concrete pile {D} m in diameter goes through soft soil and ends in a socket {l} m deep in rock. It carries {P:comma} kN. The rock can safely hold {f} kPa along the sides of the socket. Take this value over the whole socket, and neglect the soft soil and the weight of the pile.',

  figure: figRockSocket,
  model: rockSocket,
  live: null,

  items: [
    {
      ask: 'What load do the sides of the socket carry?',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'radiusForDiameter', value: (v, r) => r.R / 2 },
        { name: 'piLeftOut', value: (v, r) => v.D * v.l * v.f },
        { name: 'baseArea', value: (v, r) => (Math.PI * v.D * v.D * v.f) / 4 },
        { name: 'square', value: (v, r) => 4 * v.D * v.l * v.f },
        { name: 'double', value: (v, r) => 2 * r.R },
        { name: 'threeQuarters', value: (v, r) => 0.75 * r.R },
        { name: 'wholeLoad', value: (v, r) => v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
    {
      ask: 'What pressure does the pile put on the rock below its base?',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'wholeLoad', value: (v, r) => (4 * v.P) / (Math.PI * v.D * v.D) },
        { name: 'sidesOnly', value: (v, r) => (4 * r.R) / (Math.PI * v.D * v.D) },
        { name: 'squareBase', value: (v, r) => (v.P - r.R) / (v.D * v.D) },
        { name: 'radiusForDiameter', value: (v, r) => 4 * r.p },
        { name: 'half', value: (v, r) => r.p / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'How deep must the socket be for the sides to carry the whole load?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'restOnly', value: (v, r) => (v.P - r.R) / (Math.PI * v.D * v.f) },
        { name: 'radiusForDiameter', value: (v, r) => 2 * r.x },
        { name: 'piLeftOut', value: (v, r) => v.P / (v.D * v.f) },
        { name: 'square', value: (v, r) => v.P / (4 * v.D * v.f) },
        { name: 'squareRoot', value: (v, r) => v.l * Math.sqrt(v.P / r.R) },
        { name: 'turnedAround', value: (v, r) => (v.l * r.R) / v.P },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.x },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `The sides have an area of π(${v.D})(${v.l}) = ${g(Math.PI * v.D * v.l)} m². R = ${g(Math.PI * v.D * v.l)}(${v.f}) = ${say(r.R)} kN.`,
    `The base gets the rest: ${v.P} − ${g(r.R)} = ${g(v.P - r.R)} kN on π(${v.D})²/4 = ${g((Math.PI * v.D * v.D) / 4)} m². p = ${say(r.p)} kPa.`,
    `${v.P} = π(${v.D})(${v.f})x, so x = ${say(r.x)} m. The sides take load after a few millimeters of movement, and the base needs more. Loose rock at the bottom of the hole gives way at first. So many designers trust the sides more, or they clean and test the bottom.`,
  ],

  refs: ['Foundation engineering: drilled piles in rock'],

  // Hand-solved: 1200 pi = 3769.91; 1230.09/0.785398 = 1566.20; 5000/(400 pi) = 3.97887.
  reference_instance: { vars: { P: 5000, D: 1, l: 3, f: 400 }, answers: ['3770', '1570', '3.98'] },

  status: 'verified',
  bank_version: null,
};
