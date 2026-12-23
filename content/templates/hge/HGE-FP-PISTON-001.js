// HGE-FP-PISTON-001 — oil under a piston: pressure, travel of the piston, speed of a pressure wave.
// Situation. Original scenario and wording (ROADMAP §3).
import { pressCylinder } from '../../../js/models/pressCylinder.js';
import { figPressCylinder } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-PISTON-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.compressibility',
  archetype: 'Oil under a piston: pressure, travel of the piston, speed of a pressure wave',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 80, max: 160, step: 10, unit: 'mm' },
    L: { min: 0.8, max: 2.4, step: 0.2, unit: 'm' },
    F: { min: 40, max: 240, step: 20, unit: 'kN' },
    K: { min: 1.4, max: 1.9, step: 0.1, unit: 'GPa' },
    s: { min: 0.84, max: 0.92, step: 0.02, unit: '' },
  },
  constraints: [
    { rule: 'the pressure is 6 to 25 MPa', test: (v) => { let r; try { r = pressCylinder(v); } catch { return false; } return r.p >= 6 && r.p <= 25; } },
  ],

  stem: 'A press has a steel cylinder {d} mm in diameter that holds a column of oil {L} m long. The oil has a bulk modulus of {K} GPa and a specific gravity of {s}. A force of {F} kN is then put on the piston. The cylinder is taken as rigid, no oil leaks, and friction is neglected.',

  figure: figPressCylinder,
  model: pressCylinder,
  live: null,

  items: [
    {
      ask: 'Determine the rise of the pressure in the oil.',
      pick: 'p', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedRadiusForDiameter', value: (v, r) => 4 * r.p },
        { name: 'usedSquare', value: (v, r) => (1000 * v.F) / v.d ** 2 },
        { name: 'usedDiameterForRadius', value: (v, r) => r.p / 4 },
        { name: 'sharedByTwoFaces', value: (v, r) => r.p / 2 },
      ],
    },
    {
      ask: 'How far does the piston move?',
      pick: 'x', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedThirdOfModulus', value: (v, r) => r.x / 3 },
        { name: 'usedTwoGPa', value: (v, r) => (r.p * v.L) / 2 },
        { name: 'multipliedByGravity', value: (v, r) => r.x * v.s },
        { name: 'dividedByGravity', value: (v, r) => r.x / v.s },
      ],
    },
    {
      ask: 'How fast does a pressure wave travel through the oil?',
      pick: 'c', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedWater', value: (v, r) => Math.sqrt(v.K * 1e6) },
        { name: 'tookGravityOutOfRoot', value: (v, r) => Math.sqrt(v.K * 1e6) / v.s },
        { name: 'multipliedByGravity', value: (v, r) => Math.sqrt(v.K * 1e6 * v.s) },
        { name: 'usedUnitWeight', value: (v, r) => r.c / Math.sqrt(9.81) },
        { name: 'doubledModulus', value: (v, r) => r.c * Math.SQRT2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Area of the piston: (π/4)(${v.d})² = ${g((Math.PI * v.d ** 2) / 4)} mm². p = ${v.F}(1000)/${g((Math.PI * v.d ** 2) / 4)} = ${say(r.p)} MPa.`,
    `Bulk modulus: K = p/(ΔV/V). In a rigid cylinder ΔV/V is the travel over the length of the column.`,
    `x = pL/K = ${g(r.p)}(${1000 * v.L})/${1000 * v.K} = ${say(r.x)} mm.`,
    `Speed of the wave: c = √(K/ρ) = √[${v.K} × 10⁹/${1000 * v.s}] = ${say(r.c)} m/s.`,
  ],

  refs: ['Fluid properties: bulk modulus and speed of sound'],

  // Hand-solved: 100 000/7854 = 12.7; 12.732(1600)/1600 = 12.7; √(1.6 × 10⁹/880) = 1350.
  reference_instance: { vars: { d: 100, L: 1.6, F: 100, K: 1.6, s: 0.88 }, answers: ['12.7', '12.7', '1350'] },

  status: 'verified',
  bank_version: null,
};
