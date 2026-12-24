// MSTE-SURV-SHAFTWIRES-001 — direction of a tunnel from two wires in a shaft: error at the far end.
// Single item. Original scenario and wording (ROADMAP §3).
import { shaftWires } from '../../../js/models/shaftWires.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-SHAFTWIRES-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.construction-layout',
  archetype: 'Direction of a tunnel from two wires in a shaft: error at the far end',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 2.5, max: 6, step: 0.1, unit: 'm' },
    e: { min: 0.3, max: 1.5, step: 0.1, unit: 'mm' },
    L: { min: 0.4, max: 2.5, step: 0.1, unit: 'km' },
  },
  constraints: [
  ],

  stem: 'The direction of a tunnel is carried down a shaft with two heavy hanging wires {D} m apart. Moving air and small swings leave each wire with a sideways standard error of {e} mm at the bottom. The errors of the two wires do not depend on each other. The tunnel is driven {L} km along the line through the wires.',

  figure: null,
  model: shaftWires,
  live: null,

  items: [
    {
      ask: 'What sideways standard error does the end of the tunnel get from the error of this direction?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'oneWire', value: (v, r) => r.s / Math.SQRT2 },
        { name: 'added', value: (v, r) => r.s * Math.SQRT2 },
        { name: 'halved', value: (v, r) => r.s / 2 },
        { name: 'threeErrors', value: (v, r) => (r.s * Math.sqrt(3)) / Math.SQRT2 },
        { name: 'twoSpans', value: (v, r) => r.s * 2 },
        { name: 'meanOfTwo', value: (v, r) => r.s / Math.sqrt(8) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `The direction depends on the difference of the two sideways errors. For two independent errors it is √(${v.e}² + ${v.e}²) = ${g(Math.SQRT2 * v.e)} mm over ${v.D} m, or ${g(r.a)} seconds of arc. Over ${v.L} km this grows to ${g(Math.SQRT2 * v.e)}(${1000 * v.L}/${v.D}) = ${say(r.s)} mm. A longer distance between the wires, or a gyroscope that measures the direction in the tunnel, makes this error smaller.`,
  ],

  refs: ['Surveying: tunnel surveys, propagation of errors'],

  // Hand-solved: 5 m, 0.8 mm, 1.5 km: 1.131371 x 300 = 339.41.
  reference_instance: { vars: { D: 5, e: 0.8, L: 1.5 }, answers: ['339'] },

  status: 'verified',
  bank_version: null,
};
