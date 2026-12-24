// MSTE-SAFE-LIFTBOX-001 — lifting boxes by hand: recommended mass from the reach, the height and the lift.
// Single item. Original scenario and wording (ROADMAP §3).
import { liftBox } from '../../../js/models/liftBox.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-LIFTBOX-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Lifting boxes by hand: recommended mass from the reach, the height and the lift',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 31, max: 55, step: 1, unit: 'cm' },
    V: { min: 15, max: 60, step: 5, unit: 'cm' },
    D: { min: 40, max: 110, step: 5, unit: 'cm' },
  },
  constraints: [
    { rule: 'the lift ends below the shoulders', test: (v) => v.V + v.D <= 140 },
  ],

  stem: 'A worker lifts boxes of tiles from a pallet to a scaffold a few times a day. The hands hold the box H = {H} cm in front of the ankles. They are V = {V} cm above the floor at the start, and they rise by D = {D} cm. The lift is straight in front of the body, and the boxes have good handles. For this case the NIOSH equation gives the recommended mass 23(25/H)(1 − 0.003|V − 75|)(0.82 + 4.5/D) kg.',

  figure: null,
  model: liftBox,
  live: null,

  items: [
    {
      ask: 'What is the largest recommended mass of a box?',
      pick: 'R', unit: 'kg', sig: 3,
      distractors: [
        { name: 'noReach', value: (v, r) => 23 * r.b * r.c },
        { name: 'noHeight', value: (v, r) => 23 * r.a * r.c },
        { name: 'noLift', value: (v, r) => 23 * r.a * r.b },
        { name: 'signTurned', value: (v, r) => 23 * r.a * (1 + 0.003 * (75 - v.V)) * r.c },
        { name: 'heightFromFloor', value: (v, r) => 23 * r.a * (1 - 0.003 * v.V) * r.c },
        { name: 'liftSign', value: (v, r) => 23 * r.a * r.b * (0.82 - 4.5 / v.D) },
        { name: 'heightAdded', value: (v, r) => 23 * r.a * (1 - 0.003 * (v.V + 75)) * r.c },
        { name: 'reachOnly', value: (v, r) => 23 * r.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.02 * r.R,
    },
  ],

  solution: (v, r) => [
    `Reach: 25/${v.H} = ${g(r.a)}. Height: 1 − 0.003(${75 - v.V}) = ${g(r.b)}. Lift: 0.82 + 4.5/${v.D} = ${g(r.c)}.`,
    `The mass is 23(${g(r.a)})(${g(r.b)})(${g(r.c)}).`,
    `R = ${say(r.R)} kg. The reach counts most here: a box held close to the body may be ${g(23 * r.b * r.c)} kg.`,
  ],

  refs: ['Safety: manual lifting, revised NIOSH equation (1991)'],

  // Hand-solved: 25/40 = 0.625; 1 - 0.135 = 0.865; 0.82 + 0.06 = 0.88; 23 x 0.47575 = 10.942.
  reference_instance: { vars: { H: 40, V: 30, D: 75 }, answers: ['10.9'] },

  status: 'verified',
  bank_version: null,
};
