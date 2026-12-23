// HGE-HYDRO-TANK-001 — pressures in a closed tank with air, oil and water.
// Situation. Original scenario and wording (ROADMAP §3).
import { layeredTank } from '../../../js/models/layeredTank.js';
import { figLayeredTank } from '../../../js/figures/hydraulicWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-HYDRO-TANK-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Closed tank with air, oil and water: pressures and height in a tapped tube',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    pa: { min: 10, max: 50, step: 5, unit: 'kPa' },
    s: { min: 0.75, max: 0.9, step: 0.01, unit: '' },
    h1: { min: 1, max: 3, step: 0.25, unit: 'm' },
    h2: { min: 1, max: 3, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'oil and water depths differ', test: (v) => v.h1 !== v.h2 },
  ],

  stem: 'A closed fuel separator at a bus depot holds {h1} m of oil with a specific gravity of {s} floating on {h2} m of water. '
    + 'A gauge on the air space above the oil reads {pa} kPa. Water weighs 9.81 kN/m³.',

  figure: figLayeredTank,
  model: layeredTank,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure where the oil meets the water.',
      pick: 'p1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'forgotTheAirPressure', value: (v, r) => r.oil },
        { name: 'tookOilAsWater', value: (v, r) => v.pa + 9.81 * v.h1 },
        { name: 'subtractedTheOil', value: (v, r) => Math.abs(v.pa - r.oil) },
        { name: 'usedDepthOfWater', value: (v, r) => v.pa + 9.81 * v.s * v.h2 },
        { name: 'forgotUnitWeightOfWater', value: (v, r) => v.pa + v.s * v.h1 },
      ],
    },
    {
      ask: 'Determine the gauge pressure at the bottom of the tank.',
      pick: 'p2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'forgotTheAirPressure', value: (v, r) => r.oil + r.water },
        { name: 'tookAllAsWater', value: (v, r) => v.pa + 9.81 * (v.h1 + v.h2) },
        { name: 'tookAllAsOil', value: (v, r) => v.pa + 9.81 * v.s * (v.h1 + v.h2) },
        { name: 'forgotTheOil', value: (v, r) => v.pa + r.water },
        { name: 'swappedTheLiquids', value: (v, r) => v.pa + 9.81 * v.h1 + 9.81 * v.s * v.h2 },
      ],
    },
    {
      ask: 'An open vertical tube is tapped into the tank at the bottom and holds only water. How high above the bottom does the water stand in it?',
      pick: 'hp', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveDepthOfLiquids', value: (v, r) => v.h1 + v.h2 },
        { name: 'forgotTheAirPressure', value: (v, r) => (r.oil + r.water) / 9.81 },
        { name: 'dividedByUnitWeightOfOil', value: (v, r) => r.p2 / (9.81 * v.s) },
        { name: 'usedPressureAtTheInterface', value: (v, r) => r.p1 / 9.81 },
        { name: 'gaveHeightAboveTheOilSurface', value: (v, r) => r.hp - v.h1 - v.h2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Pressure grows with depth by the unit weight of each liquid. Oil: ${v.s}(9.81)(${v.h1}) = ${g(r.oil)} kPa. At the interface p = ${v.pa} + ${g(r.oil)} = ${f(r.p1)} kPa.`,
    `Water: 9.81(${v.h2}) = ${g(r.water)} kPa. At the bottom p = ${g(r.p1)} + ${g(r.water)} = ${f(r.p2)} kPa.`,
    `The open tube balances the pressure at the bottom with water alone: h = p/γ = ${g(r.p2)}/9.81 = ${f(r.hp)} m. It differs from the ${g(v.h1 + v.h2)} m of liquid in the tank because the air adds pressure and the oil is lighter than water.`,
  ],

  refs: ['Pressure in layers: p = p_air + Σ γh', 'Pressure head: h = p/γ'],

  // Hand-solved: oil 9.81(0.8)(2) = 15.696, so 35.696 kPa; water 14.715, so 50.411 kPa; h = 50.411/9.81 = 5.1387 m.
  reference_instance: { vars: { pa: 20, s: 0.8, h1: 2, h2: 1.5 }, answers: ['35.7', '50.4', '5.14'] },

  status: 'verified',
  bank_version: null,
};
