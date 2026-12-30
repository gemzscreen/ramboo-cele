// MSTE-CM-SLIPFORM-001 — slipform of a round silo: concrete for each hour at the highest speed.
// Single item. Original scenario and wording (ROADMAP §3).
import { slipForm } from '../../../js/models/slipForm.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-SLIPFORM-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Slipform of a round silo: concrete for each hour at the highest speed',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 6, max: 24, step: 0.5, unit: 'm' },
    t: { min: 180, max: 400, step: 10, unit: 'mm' },
    h: { min: 1.1, max: 1.4, step: 0.05, unit: 'm' },
    k: { min: 50, max: 200, step: 25, unit: 'mm' },
    T: { min: 3, max: 7, step: 0.5, unit: 'h' },
  },
  constraints: [
  ],

  stem: 'A round concrete silo has an outside diameter of {D} m and a wall {t} mm thick. It is built with a slipform, a form that climbs slowly and without stopping while concrete is placed in it. The form is {h} m deep. The fresh concrete is kept {k} mm below its top edge. Concrete must stay in the form for at least {T} hours, so that it can stand alone when it comes out below.',

  figure: null,
  model: slipForm,
  live: null,

  items: [
    {
      ask: 'How much concrete does the silo take in an hour when the form climbs as fast as it may?',
      pick: 'Q', unit: 'm³/h', sig: 3,
      distractors: [
        { name: 'fullDepth', value: (v, r) => (r.A * v.h) / v.T },
        { name: 'radiusForDiameter', value: (v, r) => 2 * r.Q },
        { name: 'halfRing', value: (v, r) => r.Q / 2 },
        { name: 'freePartAdded', value: (v, r) => (r.A * (v.h + v.k / 1000)) / v.T },
        { name: 'freePartTwice', value: (v, r) => (r.A * (v.h - v.k / 500)) / v.T },
        { name: 'squareTower', value: (v, r) => (4 * r.Q) / Math.PI },
        { name: 'oneHourLess', value: (v, r) => (r.Q * v.T) / (v.T - 1) },
        { name: 'oneHourMore', value: (v, r) => (r.Q * v.T) / (v.T + 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
  ],

  solution: (v, r) => [
    `Concrete that enters at the top level leaves the form after it has climbed ${v.h} − ${v.k / 1000} = ${g(v.h - v.k / 1000)} m. That must take ${v.T} hours, so the highest speed is ${g(r.s)} m/h.`,
    `The wall has an area of π(${v.D} − ${v.t / 1000})(${v.t / 1000}) = ${g(r.A)} m². The form takes ${g(r.A)}(${g(r.s)}) = ${say(r.Q)} m³/h. The plant must supply this day and night, because a stop would leave a cold joint or a stuck form.`,
  ],

  refs: ['Construction methods: slipforming'],

  // Hand-solved: 12.3 m, 300 mm, 1.25 m, 50 mm, 4 h: 3.6 pi(0.3) = 3.39292.
  reference_instance: { vars: { D: 12.3, t: 300, h: 1.25, k: 50, T: 4 }, answers: ['3.39'] },

  status: 'verified',
  bank_version: null,
};
