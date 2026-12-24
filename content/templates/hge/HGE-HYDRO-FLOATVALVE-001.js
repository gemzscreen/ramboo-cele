// HGE-HYDRO-FLOATVALVE-001 — plate in the floor of a tank opened by a float: water depth at opening, force on the plate.
// Situation. Original scenario and wording (ROADMAP §3).
import { floatValve } from '../../../js/models/floatValve.js';
import { figFloatValve } from '../../../js/figures/locksAndFloats.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-FLOATVALVE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Plate in the floor of a tank opened by a float: water depth at opening, force on the plate',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 0.5, max: 0.8, step: 0.05, unit: 'm' },
    d: { min: 0.15, max: 0.3, step: 0.05, unit: 'm' },
    Wf: { min: 0.1, max: 0.3, step: 0.02, unit: 'kN' },
    Wp: { min: 0.04, max: 0.12, step: 0.02, unit: 'kN' },
    c: { min: 0.8, max: 1.6, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the plate opens well after the chain is tight', test: (v) => { let r; try { r = floatValve(v); } catch { return false; } return r.h - r.h1 >= 0.08 && v.d <= 0.5 * v.D; } },
  ],

  stem: 'A round steel plate {d} m in diameter closes a hole of the same size in the floor of an open tank. There is only air below the hole. A chain {c} m long joins the plate to the flat bottom of an upright cylinder that floats on the water. The cylinder is {D} m in diameter and tall enough that it never sinks fully. It weighs {Wf} kN, and the plate weighs {Wp} kN. Water slowly fills the tank. Neglect the thickness of the plate and the weight and volume of the chain.',

  figure: figFloatValve,
  model: floatValve,
  live: null,

  items: [
    {
      ask: 'At what depth of water does the chain become tight?',
      pick: 'h1', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutDraft', value: (v, r) => v.c },
        { name: 'usedBothWeights', value: (v, r) => v.c + (v.Wf + v.Wp) / (9.81 * r.Af) },
        { name: 'subtractedDraft', value: (v, r) => v.c - v.Wf / (9.81 * r.Af) },
        { name: 'gaveOpening', value: (v, r) => r.h },
        { name: 'doubledDraft', value: (v, r) => v.c + (2 * v.Wf) / (9.81 * r.Af) },
        { name: 'usedPlateArea', value: (v, r) => v.c + v.Wf / (9.81 * r.Ap) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h1) >= 0.02 * r.h1,
    },
    {
      ask: 'At what depth of water does the plate lift?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutWater', value: (v, r) => v.c + (v.Wf + v.Wp) / (9.81 * r.Af) },
        { name: 'gaveTightChain', value: (v, r) => r.h1 },
        { name: 'leftOutPlateWeight', value: (v, r) => (v.Wf + 9.81 * r.Af * v.c) / (9.81 * (r.Af - r.Ap)) },
        { name: 'leftOutFloatWeight', value: (v, r) => (v.Wp + 9.81 * r.Af * v.c) / (9.81 * (r.Af - r.Ap)) },
        { name: 'addedAreas', value: (v, r) => (v.Wf + v.Wp + 9.81 * r.Af * v.c) / (9.81 * (r.Af + r.Ap)) },
        { name: 'usedDiameters', value: (v, r) => (v.Wf + v.Wp + 9.81 * r.Af * v.c) / (9.81 * r.Af * (1 - v.d / v.D)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.025 * r.h,
    },
    {
      ask: 'Determine the force of the water on the plate just before it lifts.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedDraft', value: (v, r) => 9.81 * r.Ap * r.y },
        { name: 'usedChain', value: (v, r) => 9.81 * r.Ap * v.c },
        { name: 'usedMeanDepth', value: (v, r) => r.F / 2 },
        { name: 'gaveChainPull', value: (v, r) => r.F + v.Wp },
        { name: 'gaveBuoyancy', value: (v, r) => 9.81 * r.Af * r.y },
        { name: 'leftOutPi', value: (v, r) => (r.F * 4) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.05 * Math.abs(r.F),
    },
  ],

  solution: (v, r) => [
    `The float alone sinks until the water it pushes aside weighs ${v.Wf} kN: ${v.Wf}/(9.81 × ${g(r.Af)}) = ${g(r.h1 - v.c)} m. The chain is tight at ${v.c} + ${g(r.h1 - v.c)} = ${say(r.h1)} m.`,
    `At depth h the float is h − ${v.c} m in the water. When the plate lifts, the buoyancy equals the two weights and the water on the plate: 9.81(${g(r.Af)})(h − ${v.c}) = ${v.Wf} + ${v.Wp} + 9.81(${g(r.Ap)})h. So h = ${say(r.h)} m.`,
    `Force on the plate: 9.81(${g(r.h)})(${g(r.Ap)}) = ${say(r.F)} kN. Only air is below it, so no water pushes up on it.`,
  ],

  refs: ['Hydrostatics: force on a level plate, buoyancy'],

  // Hand-solved: 1.08; 1.31; 0.405.
  reference_instance: { vars: { D: 0.5, d: 0.2, Wf: 0.16, Wp: 0.06, c: 1 }, answers: ['1.08', '1.33', '0.409'] },

  status: 'verified',
  bank_version: null,
};
