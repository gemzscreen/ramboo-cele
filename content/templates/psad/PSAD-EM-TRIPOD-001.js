// PSAD-EM-TRIPOD-001 — tripod hoist: force in each leg, outward push at each foot, tension in the cords between the feet.
// Situation. Original scenario and wording (ROADMAP §3).
import { tripodLoad } from '../../../js/models/tripodLoad.js';
import { figTripod } from '../../../js/figures/frameAndLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-TRIPOD-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Tripod hoist: force in each leg, outward push at each foot, tension in the cords between the feet',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 6, max: 30, step: 1, unit: 'kN' },
    h: { min: 2.5, max: 5, step: 0.25, unit: 'm' },
    a: { min: 1, max: 2.5, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the feet are out by 0.3 to 0.7 of the height', test: (v) => v.a >= 0.3 * v.h && v.a <= 0.7 * v.h },
  ],

  stem: 'A hoist hangs from a tripod of three equal steel legs. The legs meet at a pin {h} m above a smooth level floor. The feet are evenly spaced on a circle with a radius of {a} m, and the pin is right above its center. Three level cords join the feet to one another and keep them from sliding. The hoist and its load weigh {W} kN. Neglect the weight of the legs.',

  figure: figTripod,
  model: tripodLoad,
  live: null,

  items: [
    {
      ask: 'Determine the compressive force in each leg.',
      pick: 'leg', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveVerticalPart', value: (v, r) => v.W / 3 },
        { name: 'usedTwoLegs', value: (v, r) => 1.5 * r.leg },
        { name: 'usedCosineTheWrongWay', value: (v, r) => (v.W * v.h) / (3 * r.s) },
        { name: 'usedHorizontalSide', value: (v, r) => (v.W * r.s) / (3 * v.a) },
        { name: 'usedOneLeg', value: (v, r) => 3 * r.leg },
      ],
    },
    {
      ask: 'Determine the outward horizontal push of each leg on its foot.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveVerticalPart', value: (v, r) => v.W / 3 },
        { name: 'usedTheWrongTangent', value: (v, r) => (v.W * v.h) / (3 * v.a) },
        { name: 'usedLengthForHeight', value: (v, r) => (v.W * v.a) / (3 * r.s) },
        { name: 'usedWholeLoad', value: (v, r) => (v.W * v.a) / v.h },
        { name: 'usedTwoLegs', value: (v, r) => 1.5 * r.H },
      ],
    },
    {
      ask: 'Determine the tension in each cord.',
      pick: 'cord', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveHorizontalPush', value: (v, r) => r.H },
        { name: 'sharedPushEqually', value: (v, r) => r.H / 2 },
        { name: 'multipliedInsteadOfDivided', value: (v, r) => r.H * Math.sqrt(3) },
        { name: 'usedOneCord', value: (v, r) => 2 * r.cord },
        { name: 'multipliedByCosine', value: (v, r) => r.H * (Math.sqrt(3) / 2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Length of a leg: √(${v.h}² + ${v.a}²) = ${g(r.s)} m.`,
    `Each leg carries a third of the load: F(${v.h}/${g(r.s)}) = ${v.W}/3, so F = ${say(r.leg)} kN.`,
    `Outward push: H = ${g(r.leg)}(${v.a}/${g(r.s)}) = ${say(r.H)} kN.`,
    `The feet form an equilateral triangle, so the two cords at a foot each make 30° with the line to the center: 2T cos 30° = ${g(r.H)}, and T = ${say(r.cord)} kN.`,
  ],

  refs: ['Equilibrium of a joint in space'],

  // Hand-solved: s = 4.272; 4(4.272)/4 = 4.272; 4(1.5)/4 = 1.5; 1.5/(2 cos 30°) = 0.866.
  reference_instance: { vars: { W: 12, h: 4, a: 1.5 }, answers: ['4.27', '1.50', '0.866'] },

  status: 'verified',
  bank_version: null,
};
