// MSTE-QS-CONTOURPOND-001 — pond measured from a contour map: volume by average end areas.
// Single item. Original scenario and wording (ROADMAP §3).
import { contourPond } from '../../../js/models/contourPond.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-CONTOURPOND-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.earthwork',
  archetype: 'Pond measured from a contour map: volume by average end areas',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    A0: { min: 600, max: 2500, step: 100, unit: 'm²' },
    A1: { min: 2000, max: 5000, step: 100, unit: 'm²' },
    A2: { min: 4000, max: 9000, step: 100, unit: 'm²' },
    A3: { min: 7000, max: 15000, step: 100, unit: 'm²' },
    c: { min: 0.5, max: 2.5, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the pond widens evenly', test: (v) => v.A1 - v.A0 >= 1000 && v.A2 - v.A1 >= 1000 && v.A3 - v.A2 >= 1500 && v.A3 <= 2.2 * v.A2 && v.A2 <= 2.2 * v.A1 },
    { rule: 'the interval is not 1 m', test: (v) => v.c !== 1 },
  ],

  stem: 'A farm pond is measured from a contour map. The contours are {c} m apart in height. The areas inside them, from the lowest contour up to the water level, are {A0}, {A1}, {A2} and {A3} m². The bottom of the pond is flat at the lowest contour.',

  figure: null,
  model: contourPond,
  live: null,

  items: [
    {
      ask: 'How much water does the pond hold, by the method of average end areas?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'sumOfAll', value: (v, r) => v.c * (v.A0 + v.A1 + v.A2 + v.A3) },
        { name: 'endsOnly', value: (v, r) => (3 * v.c * (v.A0 + v.A3)) / 2 },
        { name: 'noHalves', value: (v, r) => v.c * (v.A1 + v.A2 + v.A3) },
        { name: 'lowerAreas', value: (v, r) => v.c * (v.A0 + v.A1 + v.A2) },
        { name: 'topAreaHalvedTwice', value: (v, r) => v.c * (v.A0 + v.A1 + v.A2 + v.A3 / 2) },
        { name: 'noInterval', value: (v, r) => r.V / v.c },
        { name: 'twice', value: (v, r) => 2 * r.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.025 * r.V,
    },
  ],

  solution: (v, r) => [
    `The four contours cut the water into three layers, each ${v.c} m high.`,
    `The volume of each layer is the mean of its two areas times its height, so the inner areas count fully and the outer ones by half.`,
    `V = ${v.c}(${v.A0}/2 + ${v.A1} + ${v.A2} + ${v.A3}/2) = ${say(r.V)} m³.`,
  ],

  refs: ['Quantity surveying: volumes from contours'],

  // Hand-solved: 1.5(1000 + 4500 + 7600 + 5500) = 27 900.
  reference_instance: { vars: { A0: 2000, A1: 4500, A2: 7600, A3: 11000, c: 1.5 }, answers: ['27900'] },

  status: 'verified',
  bank_version: null,
};
