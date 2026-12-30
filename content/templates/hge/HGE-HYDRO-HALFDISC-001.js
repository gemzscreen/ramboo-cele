// HGE-HYDRO-HALFDISC-001 — half-round plate under water, straight edge on top: push, line of action, force on the latch.
// Situation. Original scenario and wording (ROADMAP §3).
import { halfDisc } from '../../../js/models/halfDisc.js';
import { figHalfDisc } from '../../../js/figures/troughsAndDikes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-HALFDISC-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Half-round plate under water, straight edge on top: push, line of action, force on the latch',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 0.6, max: 2, step: 0.1, unit: 'm' },
    c: { min: 0.5, max: 4, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the plate is not far below the surface', test: (v) => v.c <= 3 * v.a && v.c >= 0.5 * v.a },
  ],

  stem: 'An opening in the upright wall of a water tank is closed by a flat half-round plate with a radius of {a} m. Its straight edge is on top, level, {c} m below the water surface, and has a hinge along its whole length. A latch holds the plate shut at its lowest point. The other side of the plate is in the open air. The unit weight of water is 9.81 kN/m³. The centroid of a half circle is 4r/(3π) from its straight edge, and its second moment of area about this edge is πr⁴/8.',

  figure: figHalfDisc,
  model: halfDisc,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on the plate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'edgeDepth', value: (v, r) => 9.81 * r.A * v.c },
        { name: 'halfRadius', value: (v, r) => 9.81 * r.A * (v.c + v.a / 2) },
        { name: 'wholeCircle', value: (v, r) => 2 * r.F },
        { name: 'lowestPoint', value: (v, r) => 9.81 * r.A * (v.c + v.a) },
        { name: 'centroidOnly', value: (v, r) => 9.81 * r.A * r.g },
        { name: 'restOfRadius', value: (v, r) => 9.81 * r.A * (v.c + v.a - r.g) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.02 * r.F,
    },
    {
      ask: 'How far below the water surface does this force act?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'centroid', value: (v, r) => v.c + r.g },
        { name: 'fromTheEdge', value: (v, r) => r.y - v.c },
        { name: 'twoThirds', value: (v, r) => v.c + (2 * v.a) / 3 },
        { name: 'ownAxisAsEdge', value: (v, r) => v.c + r.g + (Math.PI * v.a ** 4) / 8 / (r.A * (v.c + r.g)) },
        { name: 'halfRadius', value: (v, r) => v.c + v.a / 2 },
        { name: 'lowest', value: (v, r) => v.c + v.a },
        { name: 'mirrored', value: (v, r) => v.c + 2 * r.g - (r.y - v.c) },
        { name: 'wholeDepth', value: (v, r) => (2 * (v.c + v.a)) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.008 * r.y && formatSig(x, 3) !== formatSig(r.y, 3),
    },
    {
      ask: 'Determine the force on the latch.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'centroid', value: (v, r) => (r.F * r.g) / v.a },
        { name: 'half', value: (v, r) => r.F / 2 },
        { name: 'hinge', value: (v, r) => r.F - r.P },
        { name: 'noEdgeDepth', value: (v, r) => (9.81 * Math.PI * v.a ** 3) / 8 },
        { name: 'fromSurface', value: (v, r) => (r.F * r.y) / (v.c + v.a) },
        { name: 'whole', value: (v, r) => r.F },
        { name: 'twoThirds', value: (v, r) => (2 * r.F) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.025 * r.P,
    },
  ],

  solution: (v, r) => [
    `Area: π(${v.a})²/2 = ${g(r.A)} m². The centroid is 4(${v.a})/(3π) = ${g(r.g)} m below the straight edge, so ${g(v.c + r.g)} m below the surface. F = 9.81(${g(v.c + r.g)})(${g(r.A)}) = ${say(r.F)} kN.`,
    `Moment of the pressure about the hinge: 9.81[${v.c}(${g(r.A)})(${g(r.g)}) + π(${v.a})⁴/8] = ${g(r.M)} kN·m. The arm is ${g(r.M)}/${g(r.F)} = ${g(r.M / r.F)} m, so the force acts ${v.c} + ${g(r.M / r.F)} = ${say(r.y)} m below the surface.`,
    `The latch has the arm r: P = ${g(r.M)}/${v.a} = ${say(r.P)} kN. The hinge takes the rest, ${g(r.F - r.P)} kN.`,
  ],

  refs: ['Hydrostatics: forces on plane surfaces, center of pressure'],

  // Hand-solved: 1.2 m, 2 m: 55.681; 2.5494; 25.492.
  reference_instance: { vars: { a: 1.2, c: 2 }, answers: ['55.7', '2.55', '25.5'] },

  status: 'verified',
  bank_version: null,
};
