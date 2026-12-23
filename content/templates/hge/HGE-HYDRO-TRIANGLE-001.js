// HGE-HYDRO-TRIANGLE-001 — triangular gate with its point up: force, center of pressure, force on the latch.
// Situation. Original scenario and wording (ROADMAP §3).
import { triangleGate } from '../../../js/models/triangleGate.js';
import { figTriangleGate } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TRIANGLE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Triangular gate with its point up: force, center of pressure, force on the latch',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 1, max: 3, step: 0.1, unit: 'm' },
    h: { min: 1.5, max: 3, step: 0.1, unit: 'm' },
    y: { min: 0.5, max: 2, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the shape is not too flat or too narrow', test: (v) => v.b >= 0.6 * v.h && v.b <= 1.6 * v.h },
    { rule: 'the point is not deeper than the height', test: (v) => v.y <= v.h },
  ],

  stem: 'An opening in the vertical wall of a tank has the shape of a triangle with its point up and its base level. A gate of the same size closes it. The gate has a base of {b} m and a height of {h} m, and its point is {y} m below the surface of the fresh water in the tank. It is hinged along its base, and a latch at the point keeps it shut. The other side is open to the air. Water weighs 9.81 kN/m³.',

  figure: figTriangleGate,
  model: triangleGate,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on the gate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedMiddleOfHeight', value: (v, r) => (9.81 * (v.y + v.h / 2) * v.b * v.h) / 2 },
        { name: 'putCentroidNearPoint', value: (v, r) => (9.81 * (v.y + v.h / 3) * v.b * v.h) / 2 },
        { name: 'tookRectangle', value: (v, r) => 9.81 * (v.y + v.h / 2) * v.b * v.h },
        { name: 'usedDepthOfBase', value: (v, r) => (9.81 * (v.y + v.h) * v.b * v.h) / 2 },
        { name: 'usedDepthOfPoint', value: (v, r) => (9.81 * v.y * v.b * v.h) / 2 },
        { name: 'leftOutHalfOfArea', value: (v, r) => 2 * r.F },
      ],
    },
    {
      ask: 'How far below the water surface is the center of pressure?',
      pick: 'hp', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveCentroid', value: (v, r) => r.c },
        { name: 'usedRectangleInertia', value: (v, r) => r.c + (v.h * v.h) / 12 / r.c },
        { name: 'tookThreeQuarters', value: (v, r) => v.y + 0.75 * v.h },
        { name: 'usedInertiaAtPoint', value: (v, r) => r.c + (v.h * v.h) / 2 / r.c },
        { name: 'subtractedShift', value: (v, r) => r.c - (v.h * v.h) / 18 / r.c },
        { name: 'putCentroidNearPoint', value: (v, r) => v.y + v.h / 3 + (v.h * v.h) / 18 / (v.y + v.h / 3) },
        { name: 'tookTwoThirdsOfDepth', value: (v, r) => (2 * (v.y + v.h)) / 3 },
        { name: 'usedInertiaAtBase', value: (v, r) => r.c + (v.h * v.h) / 6 / r.c },
      ],
      valid: (x, v) => x > v.y && x < v.y + v.h,
    },
    {
      ask: 'Determine the force that the latch must take.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'tookForceAtCentroid', value: (v, r) => r.F / 3 },
        { name: 'tookMomentsAboutPoint', value: (v, r) => r.F - r.R },
        { name: 'tookHalf', value: (v, r) => r.F / 2 },
        { name: 'usedDepthsFromSurface', value: (v, r) => (r.F * (v.y + v.h - r.hp)) / (v.y + v.h) },
        { name: 'usedRectangleInertia', value: (v, r) => (r.F * (v.h / 3 - (v.h * v.h) / 12 / r.c)) / v.h },
        { name: 'putCentroidNearPoint', value: (v, r) => (2 * r.F) / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `The centroid is two thirds of the height below the point: ${v.y} + 2(${v.h})/3 = ${g(r.c)} m deep. Area: ${v.b}(${v.h})/2 = ${g((v.b * v.h) / 2)} m².`,
    `Force: 9.81(${g(r.c)})(${g((v.b * v.h) / 2)}) = ${say(r.F)} kN.`,
    `Center of pressure below the centroid: I/(Aȳ) = (bh³/36)/[(bh/2)ȳ] = h²/(18ȳ) = ${g((v.h * v.h) / 18 / r.c)} m. Depth: ${g(r.c)} + ${g((v.h * v.h) / 18 / r.c)} = ${say(r.hp)} m.`,
    `It is ${g(v.y + v.h)} − ${g(r.hp)} = ${g(v.y + v.h - r.hp)} m above the hinge. Moments about the hinge: ${g(r.F)}(${g(v.y + v.h - r.hp)})/${v.h} = ${say(r.R)} kN.`,
  ],

  refs: ['Hydrostatics: force on a plane surface, center of pressure'],

  // Hand-solved: 9.81(3)(3) = 88.3; 3 + 9/54 = 3.17; 88.29(0.83333)/3 = 24.5.
  reference_instance: { vars: { b: 2, h: 3, y: 1 }, answers: ['88.3', '3.17', '24.5'] },

  status: 'verified',
  bank_version: null,
};
