// HGE-HYDRO-BUTTRESSDAM-001 — dam of a sloping slab on buttresses: push on one bay, its horizontal part, weight that prevents sliding.
// Situation. Original scenario and wording (ROADMAP §3).
import { buttressDam } from '../../../js/models/buttressDam.js';
import { figButtressDam } from '../../../js/figures/conesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-BUTTRESSDAM-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Dam of a sloping slab on buttresses: push on one bay, its horizontal part, weight that prevents sliding',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 6, max: 20, step: 1, unit: 'm' },
    t: { min: 45, max: 65, step: 5, unit: '°' },
    s: { min: 4, max: 7, step: 0.5, unit: 'm' },
    f: { min: 0.5, max: 0.7, step: 0.05, unit: '' },
    k: { min: 1.3, max: 1.6, step: 0.1, unit: '' },
  },
  constraints: [
  ],

  stem: 'A dam consists of a flat concrete slab that slopes at {t}° from the horizontal and rests on buttresses. The water stands on top of the slab, {H} m deep. The buttresses are {s} m apart, center to center. The coefficient of friction at the base is {f}. There is no uplift, because the ground between the buttresses is open. The unit weight of water is 9.81 kN/m³.',

  figure: figButtressDam,
  model: buttressDam,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on the slab for one buttress.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'levelPart', value: (v, r) => r.X },
        { name: 'timesSine', value: (v, r) => r.X * Math.sin((v.t * Math.PI) / 180) },
        { name: 'byCosine', value: (v, r) => r.X / Math.cos((v.t * Math.PI) / 180) },
        { name: 'noHalf', value: (v, r) => 2 * r.F },
        { name: 'oneMeter', value: (v, r) => r.F / v.s },
        { name: 'sum', value: (v, r) => r.X + r.Y },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the horizontal part of this force.',
      pick: 'X', unit: 'kN', sig: 3,
      distractors: [
        { name: 'verticalPart', value: (v, r) => r.Y },
        { name: 'noHalf', value: (v, r) => 2 * r.X },
        { name: 'sineAgain', value: (v, r) => r.X * Math.sin((v.t * Math.PI) / 180) },
        { name: 'oneMeter', value: (v, r) => r.X / v.s },
        { name: 'third', value: (v, r) => (2 * r.X) / 3 },
        { name: 'whole', value: (v, r) => r.F },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.X) >= 0.03 * r.X,
    },
    {
      ask: 'What weight must the dam have for one bay, so that its safety against sliding is {k}?',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noWater', value: (v, r) => (v.k * r.X) / v.f },
        { name: 'noSafety', value: (v, r) => r.X / v.f - r.Y },
        { name: 'waterAdded', value: (v, r) => (v.k * r.X) / v.f + r.Y },
        { name: 'whole', value: (v, r) => (v.k * r.F) / v.f - r.Y },
        { name: 'safetyOnWater', value: (v, r) => (v.k * (r.X / v.f - r.Y)) },
        { name: 'frictionTimes', value: (v, r) => v.k * r.X * v.f },
        { name: 'halfWater', value: (v, r) => (v.k * r.X) / v.f - r.Y / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `The wet length of the slab is ${v.H}/sin ${v.t}° = ${g(v.H / Math.sin((v.t * Math.PI) / 180))} m and the mean pressure 9.81(${v.H})/2 = ${g((9.81 * v.H) / 2)} kPa. F = ${g((9.81 * v.H) / 2)}(${g(v.H / Math.sin((v.t * Math.PI) / 180))})(${v.s}) = ${say(r.F)} kN.`,
    `F is at a right angle to the slab. Horizontal part: F sin ${v.t}° = 9.81(${v.H})²(${v.s})/2 = ${say(r.X)} kN, the same as on an upright wall. The vertical part, F cos ${v.t}° = ${g(r.Y)} kN, presses the dam onto its base.`,
    `${v.f}(W + ${g(r.Y)}) = ${v.k}(${g(r.X)}) gives W = ${g((v.k * r.X) / v.f)} − ${g(r.Y)} = ${say(r.W)} kN. An upright wall would need ${g((v.k * r.X) / v.f)} kN. The downward push of the water reduces the concrete that is needed.`,
  ],

  refs: ['Hydrostatics: dams, safety against sliding'],

  // Hand-solved: 10 m, 50 degrees, 5 m, 0.6, 1.5: 3201.5; 2452.5; 4073.4.
  reference_instance: { vars: { H: 10, t: 50, s: 5, f: 0.6, k: 1.5 }, answers: ['3200', '2450', '4070'] },

  status: 'verified',
  bank_version: null,
};
