// MSTE-SAFE-FORKLIFT-001 — forklift with a long load: load that it may still lift.
// Single item. Original scenario and wording (ROADMAP §3).
import { forkliftReach } from '../../../js/models/forkliftReach.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-FORKLIFT-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Forklift with a long load: load that it may still lift',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 1500, max: 4500, step: 100, unit: 'kg' },
    a: { min: 380, max: 560, step: 20, unit: 'mm' },
    b: { min: 500, max: 600, step: 100, unit: 'mm' },
    c: { min: 700, max: 1200, step: 50, unit: 'mm' },
  },
  constraints: [
    { rule: 'the load reaches clearly farther than rated', test: (v) => v.c >= v.b + 150 },
  ],

  stem: 'The plate of a forklift allows {Q} kg with the center of the load {b} mm in front of the face of the forks. This face is {a} mm in front of the front axle, about which the machine would tip. A stack of long boards lies lengthwise on the forks, with its center {c} mm in front of the face.',

  figure: null,
  model: forkliftReach,
  live: null,

  items: [
    {
      ask: 'Which mass gives the same tipping moment as the rated load?',
      pick: 'P', unit: 'kg', sig: 3,
      distractors: [
        { name: 'noAxle', value: (v, r) => (v.Q * v.b) / v.c },
        { name: 'sameLoad', value: (v, r) => v.Q },
        { name: 'axleOnlyBelow', value: (v, r) => (v.Q * v.b) / (v.a + v.c) },
        { name: 'straightLine', value: (v, r) => v.Q * (1 - (v.c - v.b) / (v.a + v.b)) },
        { name: 'turned', value: (v, r) => (v.Q * (v.a + v.c)) / (v.a + v.b) },
        { name: 'square', value: (v, r) => v.Q * ((v.a + v.b) / (v.a + v.c)) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `The rated load has its center ${v.a} + ${v.b} = ${v.a + v.b} mm in front of the axle. Moment: ${v.Q}(${(v.a + v.b) / 1000}) = ${g(r.M)} kg·m.`,
    `The boards have their center ${v.a} + ${v.c} = ${v.a + v.c} mm in front of the axle.`,
    `Mass: ${g(r.M)}/${(v.a + v.c) / 1000} = ${say(r.P)} kg. The makers give a chart for this. With the mast raised or leaning forward, or on a slope, the forklift tips with less.`,
  ],

  refs: ['Construction safety: material handling'],

  // Hand-solved: 2500 kg, 450, 500 and 800 mm: 2375/1.25 = 1900.
  reference_instance: { vars: { Q: 2500, a: 450, b: 500, c: 800 }, answers: ['1900'] },

  status: 'verified',
  bank_version: null,
};
