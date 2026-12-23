// HGE-HYDRO-DOME-001 — half-sphere cover on the floor of a tank: downward force, level force on one half, deepest water.
// Situation. Original scenario and wording (ROADMAP §3).
import { domeCover } from '../../../js/models/domeCover.js';
import { figDomeCover } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-DOME-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Half-sphere cover on the floor of a tank: downward force, level force on one half, deepest water',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    R: { min: 0.4, max: 1, step: 0.1, unit: 'm' },
    h: { min: 2, max: 5, step: 0.5, unit: 'm' },
    F: { min: 20, max: 160, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the limit is 1.15 to 1.8 times the force at the present depth', test: (v) => { let r; try { r = domeCover(v); } catch { return false; } return v.F >= 1.15 * r.V && v.F <= 1.8 * r.V; } },
    { rule: 'the water is at least three radii deep', test: (v) => v.h >= 3 * v.R },
  ],

  stem: 'A round hole in the level floor of a water tank is closed by a steel cover shaped like half of a sphere, {R} m in radius, that bulges up into the water. The water is {h} m deep above the floor, and the space under the cover is dry and open to the air. Water weighs 9.81 kN/m³. Neglect the weight of the cover.',

  figure: figDomeCover,
  model: domeCover,
  live: null,

  items: [
    {
      ask: 'Determine the force that presses the cover down on the floor.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedWholeColumn', value: (v, r) => 9.81 * r.A * v.h },
        { name: 'usedDepthToTop', value: (v, r) => 9.81 * r.A * (v.h - v.R) },
        { name: 'usedCurvedArea', value: (v, r) => 2 * r.V },
        { name: 'addedDome', value: (v, r) => 9.81 * (r.A * v.h + (2 * r.A * v.R) / 3) },
        { name: 'usedConeVolume', value: (v, r) => 9.81 * (r.A * v.h - (r.A * v.R) / 3) },
      ],
    },
    {
      ask: 'An upright plane through the center cuts the cover in two halves. Determine the level force of the water on one half.',
      pick: 'half', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedWholeCircle', value: (v, r) => 2 * r.half },
        { name: 'usedDepthToFloor', value: (v, r) => (9.81 * r.A * v.h) / 2 },
        { name: 'usedMiddleOfHeight', value: (v, r) => (9.81 * r.A * (v.h - v.R / 2)) / 2 },
        { name: 'addedCentroid', value: (v, r) => (9.81 * r.A * (v.h + (4 * v.R) / (3 * Math.PI))) / 2 },
      ],
    },
    {
      ask: 'The cover and its rim can safely take a downward force of {F} kN. What is the greatest depth of water allowed?',
      pick: 'hmax', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutDome', value: (v, r) => v.F / (9.81 * r.A) },
        { name: 'scaledTheDepth', value: (v, r) => (v.h * v.F) / r.V },
        { name: 'subtractedDome', value: (v, r) => v.F / (9.81 * r.A) - (2 * v.R) / 3 },
        { name: 'addedRadius', value: (v, r) => v.F / (9.81 * r.A) + v.R },
      ],
    },
  ],

  solution: (v, r) => [
    `Area of the hole: π(${v.R})² = ${g(r.A)} m².`,
    `The force down is the weight of the water above the cover: the full column less the half sphere. V = 9.81[${g(r.A)}(${v.h}) − (2/3)π(${v.R})³] = ${say(r.V)} kN.`,
    `The level force on one half is the force on its upright shadow, a half circle of ${g(r.A / 2)} m². Its centroid is 4R/(3π) = ${g((4 * v.R) / (3 * Math.PI))} m above the floor.`,
    `Level force: 9.81(${g(r.A / 2)})(${v.h} − ${g((4 * v.R) / (3 * Math.PI))}) = ${say(r.half)} kN. The other half is pushed the other way, so the two cancel.`,
    `For ${v.F} kN: the volume above the cover is ${v.F}/9.81 = ${g(v.F / 9.81)} m³. h = [${g(v.F / 9.81)} + ${g((2 * r.A * v.R) / 3)}]/${g(r.A)} = ${say(r.hmax)} m.`,
  ],

  refs: ['Hydrostatics: forces on curved surfaces'],

  // Hand-solved: 1.1310(3) − 0.4524 = 2.9405; × 9.81 = 28.8; 9.81(0.5655)(2.7454) = 15.2; 36/11.095 + 0.4 = 3.64.
  reference_instance: { vars: { R: 0.6, h: 3, F: 36 }, answers: ['28.8', '15.2', '3.64'] },

  status: 'verified',
  bank_version: null,
};
