// HGE-HYDRO-BAGDIKE-001 — dike of sandbags against a flood: downward force, safety against sliding, place of the resultant.
// Situation. Original scenario and wording (ROADMAP §3).
import { bagDike } from '../../../js/models/bagDike.js';
import { figBagDike } from '../../../js/figures/spheresAndHoops.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-BAGDIKE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Dike of sandbags against a flood: downward force, safety against sliding, place of the resultant',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 0.6, max: 1.2, step: 0.1, unit: 'm' },
    B: { min: 2.4, max: 6, step: 0.2, unit: 'm' },
    H: { min: 1, max: 2, step: 0.1, unit: 'm' },
    y: { min: 0.8, max: 1.8, step: 0.1, unit: 'm' },
    g: { min: 15, max: 18, step: 0.5, unit: 'kN/m³' },
    f: { min: 0.3, max: 0.5, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'some height above the water', test: (v) => v.H - v.y >= 0.15 && v.H - v.y <= 0.45 },
    { rule: 'slopes that bags can hold', test: (v) => v.B - v.b >= 1.6 * v.H && v.B - v.b <= 3 * v.H },
  ],

  stem: 'Workers build a dike of sandbags along a road before a flood. It is {H} m high, {b} m wide at the top and {B} m wide at the base, with equal slopes on both sides. The filled bags weigh {g} kN/m³. A plastic sheet covers the wet side. The water stands {y} m deep. The coefficient of friction at the base is {f}. Neglect uplift. The unit weight of water is 9.81 kN/m³. Take one meter of the dike.',

  figure: figBagDike,
  model: bagDike,
  live: null,

  items: [
    {
      ask: 'Determine the total downward force on the base, from the bags and the water above the slope.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'bagsOnly', value: (v, r) => r.W },
        { name: 'rectangle', value: (v, r) => v.g * v.H * v.B + r.Y },
        { name: 'topWidth', value: (v, r) => v.g * v.H * v.b + r.Y },
        { name: 'slopeAsRectangle', value: (v, r) => r.W + 2 * r.Y },
        { name: 'allPush', value: (v, r) => r.W + r.E },
        { name: 'waterDeducted', value: (v, r) => r.W - r.Y },
        { name: 'slopeOnly', value: (v, r) => r.W / 2 + r.Y },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.02 * r.V,
    },
    {
      ask: 'Determine the factor of safety against sliding.',
      pick: 'k', unit: '', sig: 3,
      distractors: [
        { name: 'bagsOnly', value: (v, r) => (v.f * r.W) / r.E },
        { name: 'noFriction', value: (v, r) => r.V / r.E },
        { name: 'noHalf', value: (v, r) => r.k / 2 },
        { name: 'fullHeight', value: (v, r) => (v.f * r.V) / ((9.81 * v.H * v.H) / 2) },
        { name: 'waterDeducted', value: (v, r) => (v.f * (r.W - r.Y)) / r.E },
        { name: 'half', value: (v, r) => 2 * r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
    {
      ask: 'How far from the dry edge of the base does the resultant of all forces cut the base?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'middle', value: (v, r) => v.B / 2 },
        { name: 'noPush', value: (v, r) => (r.x * r.V + (r.E * v.y) / 3) / r.V },
        { name: 'fromWet', value: (v, r) => v.B - r.x },
        { name: 'waterAtEdge', value: (v, r) => r.x - (r.Y * v.B) / r.V },
        { name: 'third', value: (v, r) => v.B / 3 },
        { name: 'halfDepth', value: (v, r) => (r.x * r.V - (r.E * v.y) / 6) / r.V },
        { name: 'noWater', value: (v, r) => ((r.W * v.B) / 2 - (r.E * v.y) / 3) / r.W },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.025 * r.x,
    },
  ],

  solution: (v, r) => [
    `Bags: ${v.g}(${v.H})(${v.b} + ${v.B})/2 = ${g(r.W)} kN. The slope is ${g(r.n)} horizontal to 1 vertical, so the water above it weighs 9.81(${v.y})²(${g(r.n)})/2 = ${g(r.Y)} kN. Total: ${say(r.V)} kN.`,
    `Push of the water: 9.81(${v.y})²/2 = ${g(r.E)} kN. Safety: ${v.f}(${g(r.V)})/${g(r.E)} = ${say(r.k)}.`,
    `Moments about the dry edge: ${g(r.W)}(${g(v.B / 2)}) + ${g(r.Y)}(${v.B} − ${g((r.n * v.y) / 3)}) − ${g(r.E)}(${g(v.y / 3)}) = ${g(r.x * r.V)} kN·m. x = ${g(r.x * r.V)}/${g(r.V)} = ${say(r.x)} m. The middle third of the base lies from ${g(v.B / 3)} to ${g((2 * v.B) / 3)} m, so the resultant is ${r.x > v.B / 3 && r.x < (2 * v.B) / 3 ? 'inside it' : 'outside it'}. Dikes like this fail more often by water that finds a way under or through them.`,
  ],

  refs: ['Hydrostatics: small dams, sliding and resultant'],

  // Hand-solved: 1 and 5 m, 2 m, 1.5 m, 17, 0.5: 113.04; 5.121; 2.646.
  reference_instance: { vars: { b: 1, B: 5, H: 2, y: 1.6, g: 17, f: 0.5 }, answers: ['115', '4.56', '2.66'] },

  status: 'verified',
  bank_version: null,
};
