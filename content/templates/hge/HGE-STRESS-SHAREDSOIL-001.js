// HGE-STRESS-SHAREDSOIL-001 — two footings side by side with the 2:1 method: depth where their stresses meet, stress above it, stress below it.
// Situation. Original scenario and wording (ROADMAP §3).
import { sharedSoil } from '../../../js/models/sharedSoil.js';
import { figSharedSoil } from '../../../js/figures/layersAndCircles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-SHAREDSOIL-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Two footings side by side with the 2:1 method: depth where their stresses meet, stress above it, stress below it',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 1.2, max: 3, step: 0.2, unit: 'm' },
    c: { min: 3, max: 7, step: 0.25, unit: 'm' },
    P: { min: 300, max: 2000, step: 50, unit: 'kN' },
    z: { min: 0.5, max: 4, step: 0.25, unit: 'm' },
    w: { min: 3, max: 9, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'one depth above the meeting point and one below it', test: (v) => v.z <= 0.85 * (v.c - v.B) && v.z >= 0.3 * (v.c - v.B) && v.w >= 1.3 * (v.c - v.B) && v.w <= 2.6 * (v.c - v.B) },
    { rule: 'usual pressure under a footing', test: (v) => v.P / v.B ** 2 >= 100 && v.P / v.B ** 2 <= 320 },
  ],

  stem: 'Two equal square footings, {B} m by {B} m, stand side by side on clay, {c} m apart from center to center. Each carries {P} kN. Take the load of each footing as spread over an area that widens by 1 to 2: half a meter on every side for each meter of depth, with an even stress over this area. Where the areas of both footings cover each other, their stresses are added.',

  figure: figSharedSoil,
  model: sharedSoil,
  live: null,

  items: [
    {
      ask: 'At what depth below the footings do the two spread areas first meet?',
      pick: 'o', unit: 'm', sig: 3,
      distractors: [
        { name: 'twice', value: (v, r) => 2 * r.o },
        { name: 'half', value: (v, r) => r.o / 2 },
        { name: 'centers', value: (v, r) => v.c },
        { name: 'halfCenters', value: (v, r) => v.c / 2 },
        { name: 'widthAdded', value: (v, r) => v.c + v.B },
        { name: 'halfWidth', value: (v, r) => v.c - v.B / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.o) >= 0.03 * r.o,
    },
    {
      ask: 'Determine the stress increase at a depth of {z} m below the center of one footing.',
      pick: 'a', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'contact', value: (v, r) => v.P / v.B ** 2 },
        { name: 'bothFootings', value: (v, r) => 2 * r.a },
        { name: 'oneWay', value: (v, r) => v.P / (v.B * (v.B + v.z)) },
        { name: 'halfSpread', value: (v, r) => v.P / (v.B + v.z / 2) ** 2 },
        { name: 'doubleSpread', value: (v, r) => v.P / (v.B + 2 * v.z) ** 2 },
        { name: 'noFooting', value: (v, r) => v.P / v.z ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'Determine the stress increase at a depth of {w} m, halfway between the two footings.',
      pick: 'b', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'oneFooting', value: (v, r) => r.b / 2 },
        { name: 'oneWay', value: (v, r) => (2 * v.P) / (v.B * (v.B + v.w)) },
        { name: 'oneArea', value: (v, r) => (2 * v.P) / ((v.B + v.c + v.w) * (v.B + v.w)) },
        { name: 'doubleSpread', value: (v, r) => (2 * v.P) / (v.B + 2 * v.w) ** 2 },
        { name: 'noFooting', value: (v, r) => (2 * v.P) / v.w ** 2 },
        { name: 'halfSpread', value: (v, r) => (2 * v.P) / (v.B + v.w / 2) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
  ],

  solution: (v, r) => [
    `The clear distance between the footings is ${v.c} − ${v.B} = ${g(r.o)} m. Each area gains half a meter on that side for each meter of depth, both together one meter. They meet at a depth of ${say(r.o)} m.`,
    `At ${v.z} m the areas are still apart: ${v.P}/(${v.B} + ${v.z})² = ${say(r.a)} kPa.`,
    `At ${v.w} m both areas cover the point halfway: 2(${v.P})/(${v.B} + ${v.w})² = ${say(r.b)} kPa. A single footing would give half of this. So footings that stand close together settle more than one alone.`,
  ],

  refs: ['Soil mechanics: 2:1 method, neighboring footings'],

  // Hand-solved: 2 m, 5 m, 800 kN, 2 and 6 m: 3; 50; 25.
  reference_instance: { vars: { B: 2, c: 5, P: 800, z: 2, w: 6 }, answers: ['3.00', '50.0', '25.0'] },

  status: 'verified',
  bank_version: null,
};
