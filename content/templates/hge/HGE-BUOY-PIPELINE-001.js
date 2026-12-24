// HGE-BUOY-PIPELINE-001 — pipeline on the sea bed: uplift when empty, spacing of concrete weights, force when full of oil.
// Situation. Original scenario and wording (ROADMAP §3).
import { seabedPipe } from '../../../js/models/seabedPipe.js';
import { figSeabedPipe } from '../../../js/figures/locksAndFloats.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-PIPELINE-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Pipeline on the sea bed: uplift when empty, spacing of concrete weights, force when full of oil',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 500, max: 900, step: 50, unit: 'mm' },
    t: { min: 9, max: 14, step: 1, unit: 'mm' },
    Vc: { min: 0.4, max: 1.2, step: 0.1, unit: 'm³' },
    k: { min: 1.2, max: 1.6, step: 0.1, unit: '' },
    s: { min: 0.82, max: 0.9, step: 0.02, unit: '' },
  },
  constraints: [
    { rule: 'the empty pipe floats and the full pipe sinks', test: (v) => { let r; try { r = seabedPipe(v); } catch { return false; } return r.u >= 0.6 && r.net >= 0.4 && r.S >= 1.5 && r.S <= 8; } },
  ],

  stem: 'A steel pipeline with an outer diameter of {D} mm and a wall of {t} mm is laid empty on the sea bed. Concrete weights of {Vc} m³ each are strapped to it so that it stays down. Unit weights: steel 77 kN/m³, concrete 24 kN/m³, seawater 10.06 kN/m³ and fresh water 9.81 kN/m³. Neglect the grip of the sea bed.',

  figure: figSeabedPipe,
  model: seabedPipe,
  live: null,

  items: [
    {
      ask: 'Determine the net uplift on one metre of the empty pipe, without the weights.',
      pick: 'u', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutPipeWeight', value: (v, r) => r.B },
        { name: 'usedFreshWater', value: (v, r) => 9.81 * r.Ao - r.w },
        { name: 'usedInnerArea', value: (v, r) => 10.06 * r.Ai - r.w },
        { name: 'gavePipeWeight', value: (v, r) => r.w },
        { name: 'addedWeight', value: (v, r) => r.B + r.w },
        { name: 'usedBuoyantSteel', value: (v, r) => r.B - (66.94 * r.w) / 77 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.u) >= 0.04 * r.u,
    },
    {
      ask: 'The weight of the concrete under water must be {k} times this uplift. Determine the largest spacing of the concrete weights.',
      pick: 'S', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedWeightInAir', value: (v, r) => (24 * v.Vc) / (v.k * r.u) },
        { name: 'leftOutFactor', value: (v, r) => v.k * r.S },
        { name: 'usedWholeBuoyancy', value: (v, r) => (13.94 * v.Vc) / (v.k * r.B) },
        { name: 'factorTwice', value: (v, r) => r.S / v.k },
        { name: 'inAirNoFactor', value: (v, r) => (24 * v.Vc) / r.u },
        { name: 'usedPipeWeight', value: (v, r) => (13.94 * v.Vc) / (v.k * r.w) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.04 * r.S,
    },
    {
      ask: 'Later the pipe is full of oil with a specific gravity of {s}. Determine the net downward force on one metre of the pipe, without the concrete weights.',
      pick: 'net', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutPipeWeight', value: (v, r) => Math.abs(r.oil - r.B) },
        { name: 'gaveOilWeight', value: (v, r) => r.oil },
        { name: 'leftOutBuoyancy', value: (v, r) => r.oil + r.w },
        { name: 'usedOuterArea', value: (v, r) => 9.81 * v.s * r.Ao - r.u },
        { name: 'addedUplift', value: (v, r) => r.oil + r.u },
        { name: 'usedWaterInPipe', value: (v, r) => 9.81 * r.Ai - r.u },
        { name: 'gaveUplift', value: (v, r) => r.u },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.net) >= 0.05 * Math.abs(r.net),
    },
  ],

  solution: (v, r) => [
    `Steel in one metre: (π/4)(${v.D / 1000}² − ${(v.D - 2 * v.t) / 1000}²) = ${g(r.Ao - r.Ai)} m³, which weighs ${g(r.w)} kN. Buoyancy: 10.06(π/4)(${v.D / 1000}²) = ${g(r.B)} kN. Net uplift: ${say(r.u)} kN/m.`,
    `Under water each concrete weight pulls down with ${v.Vc}(24 − 10.06) = ${g(13.94 * v.Vc)} kN. Spacing: ${g(13.94 * v.Vc)}/(${v.k} × ${g(r.u)}) = ${say(r.S)} m.`,
    `The oil weighs 9.81(${v.s})(π/4)(${(v.D - 2 * v.t) / 1000}²) = ${g(r.oil)} kN/m. Net force down: ${g(r.oil)} + ${g(r.w)} − ${g(r.B)} = ${say(r.net)} kN/m.`,
  ],

  refs: ['Hydraulics: buoyancy, pipelines under water'],

  // Hand-solved: 1.14; 4.90; 1.06.
  reference_instance: { vars: { D: 600, t: 12, Vc: 0.6, k: 1.5, s: 0.86 }, answers: ['1.14', '4.90', '1.06'] },

  status: 'verified',
  bank_version: null,
};
