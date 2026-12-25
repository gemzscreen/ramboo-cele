// MSTE-CALC-PARAPLATE-001 — second moment of the area under a parabola about its straight base.
// Single item. Original scenario and wording (ROADMAP §3).
import { parabolaPlate } from '../../../js/models/parabolaPlate.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-PARAPLATE-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Second moment of the area under a parabola about its straight base',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 200, max: 600, step: 20, unit: 'mm' },
    h: { min: 100, max: 400, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'a plate that is neither a strip nor a post', test: (v) => v.h >= 0.4 * v.b && v.h <= 1.2 * v.b },
  ],

  stem: 'A steel plate is bounded by a straight base {b} mm long and by a parabola. The parabola starts and ends at the ends of the base and is highest above the middle of the base, at {h} mm.',

  figure: null,
  model: parabolaPlate,
  live: null,

  items: [
    {
      ask: 'Find the moment of inertia of the area of the plate about its base.',
      pick: 'I', unit: '× 10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'rectangle', value: (v, r) => (v.b * v.h ** 3) / 3e6 },
        { name: 'triangle', value: (v, r) => (v.b * v.h ** 3) / 12e6 },
        { name: 'aboutCentroid', value: (v, r) => r.I - r.A * r.y * r.y / 1e6 },
        { name: 'halfPlate', value: (v, r) => r.I / 2 },
        { name: 'halfHeightSquared', value: (v, r) => (r.A * v.h * v.h) / 4e6 },
        { name: 'thirdLeftOut', value: (v, r) => 3 * r.I },
        { name: 'centroidSquared', value: (v, r) => (r.A * r.y * r.y) / 1e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I) >= 0.03 * r.I,
    },
  ],

  solution: (v, r) => [
    `Measure x from the middle of the base: y = ${v.h}[1 − (x/${v.b / 2})²].`,
    `A strip dx wide and y high adds y³dx/3 about the base. With u = x/${v.b / 2}, I = (2)(${v.h}³/3)(${v.b / 2}) times the integral of (1 − u²)³ from 0 to 1. This integral is 1 − 1 + 3/5 − 1/7 = 16/35.`,
    `I = (2/3)(${v.h}³)(${v.b / 2})(16/35) = 16(${v.b})(${v.h}³)/105 = ${say(r.I)} × 10⁶ mm⁴.`,
  ],

  refs: ['Calculus: moment of inertia of an area by integration'],

  // Hand-solved: 16(300)(8 000 000)/105 = 365.71 × 10^6.
  reference_instance: { vars: { b: 300, h: 200 }, answers: ['366'] },

  status: 'verified',
  bank_version: null,
};
