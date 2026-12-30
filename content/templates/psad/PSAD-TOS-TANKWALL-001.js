// PSAD-TOS-TANKWALL-001 — tank wall held by the roof slab: force on the roof, moment at the base, largest moment in the wall.
// Situation. Original scenario and wording (ROADMAP §3).
import { tankWall } from '../../../js/models/tankWall.js';
import { figTankWall } from '../../../js/figures/hungDeck.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-TANKWALL-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.indeterminate-structures',
  archetype: 'Tank wall held by the roof slab: force on the roof, moment at the base, largest moment in the wall',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 2.4, max: 6, step: 0.1, unit: 'm' },
    g: { min: 10, max: 11.6, step: 0.2, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'a wall that spans upright', test: (v) => v.H * v.g >= 26 },
  ],

  stem: 'A long tank for sludge has walls that are {H} m high from the floor to the roof slab. A wall is fixed at its base. The roof slab holds its top in place, but the top is free to turn. The tank is full of sludge with a unit weight of {g} kN/m³, up to the roof, and presses on the wall as a liquid does. The thickness of the wall is constant. Take one meter of the wall, away from the corners.',

  figure: figTankWall,
  model: tankWall,
  live: null,

  items: [
    {
      ask: 'Determine the force between the wall and the roof slab.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'simpleWall', value: (v, r) => (v.g * v.H * v.H) / 6 },
        { name: 'halfOfAll', value: (v, r) => (v.g * v.H * v.H) / 4 },
        { name: 'uniform', value: (v, r) => (3 * v.g * v.H * v.H) / 16 },
        { name: 'uniformFull', value: (v, r) => (3 * v.g * v.H * v.H) / 8 },
        { name: 'atBase', value: (v, r) => r.B },
        { name: 'fixedBoth', value: (v, r) => (3 * v.g * v.H * v.H) / 20 },
        { name: 'half', value: (v, r) => r.R / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
    {
      ask: 'Determine the bending moment in the wall at its base.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'cantilever', value: (v, r) => (v.g * v.H ** 3) / 6 },
        { name: 'uniform', value: (v, r) => (v.g * v.H ** 3) / 8 },
        { name: 'fixedBoth', value: (v, r) => (v.g * v.H ** 3) / 20 },
        { name: 'fixedTop', value: (v, r) => (v.g * v.H ** 3) / 30 },
        { name: 'uniformHalf', value: (v, r) => (v.g * v.H ** 3) / 16 },
        { name: 'span', value: (v, r) => r.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Determine the largest bending moment of the other sign, between the base and the roof.',
      pick: 'S', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'simpleWall', value: (v, r) => (v.g * v.H ** 3) / (9 * Math.sqrt(3)) },
        { name: 'atMiddle', value: (v, r) => (v.g * v.H ** 3) * (1 / 20 - 1 / 48) },
        { name: 'noLoad', value: (v, r) => (r.R * v.H) / Math.sqrt(5) },
        { name: 'base', value: (v, r) => r.M },
        { name: 'uniform', value: (v, r) => (9 * v.g * v.H ** 3) / 256 },
        { name: 'fixedBoth', value: (v, r) => 0.0214 * v.g * v.H ** 3 },
        { name: 'halfBase', value: (v, r) => 0.6 * r.M },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.025 * r.S,
    },
  ],

  solution: (v, r) => [
    `The pressure grows from zero to ${v.g}(${v.H}) = ${g(v.g * v.H)} kPa. Without the roof the top would move wH⁴/(30EI), and the force R moves it back by RH³/(3EI). So R = wH/10 = ${g(v.g * v.H)}(${v.H})/10 = ${say(r.R)} kN on each meter.`,
    `M = wH²/6 − RH = ${g((v.g * v.H ** 3) / 6)} − ${g(r.R * v.H)} = ${say(r.M)} kN·m, which is wH²/15.`,
    `The shear is zero at the depth x where ${v.g}x²/2 = ${g(r.R)}: x = ${g(r.x)} m. There the moment is ${g(r.R)}(${g(r.x)}) − ${v.g}(${g(r.x)})³/6 = ${say(r.S)} kN·m, with the tension on the outer face. The roof slab must be tied to the wall for the force R, and both faces of the wall need steel.`,
  ],

  refs: ['Theory of structures: propped wall under a triangular load'],

  // Hand-solved: 4 m, 11 kN/m3: 17.6; 46.93; 20.99.
  reference_instance: { vars: { H: 4, g: 11 }, answers: ['17.6', '46.9', '21.0'] },

  status: 'verified',
  bank_version: null,
};
