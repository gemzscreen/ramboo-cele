// MSTE-QS-STAIR-001 — one flight of stairs: concrete of the steps and the sloping slab.
// Single item. Original scenario and wording (ROADMAP §3).
import { stairConcrete } from '../../../js/models/stairConcrete.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-STAIR-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'One flight of stairs: concrete of the steps and the sloping slab',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 8, max: 16, step: 1, unit: 'steps' },
    R: { min: 150, max: 190, step: 5, unit: 'mm' },
    T: { min: 250, max: 300, step: 10, unit: 'mm' },
    t: { min: 100, max: 160, step: 10, unit: 'mm' },
    w: { min: 1, max: 2, step: 0.1, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A straight flight of concrete stairs is {w} m wide and has {n} equal steps. Each step has a riser of {R} mm and a tread of {T} mm. Below the steps runs a sloping slab, {t} mm thick, measured square to its slope from its underside to the inner corners of the steps. Leave out the landings and any waste.',

  figure: null,
  model: stairConcrete,
  live: null,

  items: [
    {
      ask: 'Determine the volume of concrete in the flight.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutSteps', value: (v, r) => (v.w * v.n * r.b) / 1e6 },
        { name: 'leftOutSlab', value: (v, r) => (v.w * v.n * r.a) / 1e6 },
        { name: 'slabOnTheLevel', value: (v, r) => (v.w * v.n * (r.a + v.t * v.T)) / 1e6 },
        { name: 'fullRectangles', value: (v, r) => (v.w * v.n * (2 * r.a + r.b)) / 1e6 },
        { name: 'oneStepLess', value: (v, r) => (r.V * (v.n - 1)) / v.n },
        { name: 'slabAlongRiserAndTread', value: (v, r) => (v.w * v.n * (r.a + v.t * (v.R + v.T))) / 1e6 },
        { name: 'usedHalfWaist', value: (v, r) => (v.w * v.n * (r.a + r.b / 2)) / 1e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `Each step is a triangle on the slab: ${v.R}(${v.T})/2 = ${g(r.a)} mm².`,
    `Under each step the slab is √(${v.R}² + ${v.T}²) = ${g(r.s)} mm long on the slope, so its area is ${v.t}(${g(r.s)}) = ${g(r.b)} mm².`,
    `Volume: ${v.n}(${v.w})(${g(r.a)} + ${g(r.b)})/10⁶ = ${say(r.V)} m³.`,
  ],

  refs: ['Quantity surveying: concrete of stairs'],

  // Hand-solved: 1.5(10)(0.015 + 0.025) = 0.6.
  reference_instance: { vars: { n: 10, R: 150, T: 200, t: 100, w: 1.5 }, answers: ['0.600'] },

  status: 'verified',
  bank_version: null,
};
