// MSTE-SAFE-GONDOLA-001 — hanging platform on roof beams: counterweight for four times the load.
// Single item. Original scenario and wording (ROADMAP §3).
import { gondolaWeight } from '../../../js/models/gondolaWeight.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-GONDOLA-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Hanging platform on roof beams: counterweight for four times the load',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 3, max: 10, step: 0.5, unit: 'kN' },
    o: { min: 0.4, max: 1, step: 0.05, unit: 'm' },
    b: { min: 3, max: 6, step: 0.25, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A hanging platform for facade work is held by two steel beams on the roof. The rope on each beam carries {P} kN. It hangs {o} m outside the front support of the beam. The counterweight stands on the beam {b} m behind that support. The beam must not tip even when the rope pulls with four times its load.',

  figure: null,
  model: gondolaWeight,
  live: null,

  items: [
    {
      ask: 'What is the smallest mass of counterweight that each beam needs? Neglect the mass of the beam.',
      pick: 'm', unit: 'kg', sig: 3,
      distractors: [
        { name: 'noSafety', value: (v, r) => r.m / 4 },
        { name: 'wholeBeam', value: (v, r) => (4000 * v.P * v.o) / (9.81 * (v.b + v.o)) },
        { name: 'safetyOfTwo', value: (v, r) => r.m / 2 },
        { name: 'safetyOfThree', value: (v, r) => 0.75 * r.m },
        { name: 'weightForMass', value: (v, r) => (1000 * v.P * v.o) / v.b },
        { name: 'bothBeams', value: (v, r) => 2 * r.m },
        { name: 'shortArm', value: (v, r) => (4000 * v.P * v.o) / (9.81 * (v.b - v.o)) },
        { name: 'safetyOfFive', value: (v, r) => 1.25 * r.m },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.m) >= 0.03 * r.m,
    },
  ],

  solution: (v, r) => [
    `The beam tips about its front support. Four times the load: 4(${v.P}) = ${4 * v.P} kN.`,
    `Moments about the front support: ${4 * v.P}(${v.o}) = W(${v.b}), so W = ${g((4 * v.P * v.o) / v.b)} kN.`,
    `Mass: ${g((4 * v.P * v.o) / v.b)}(1000)/9.81 = ${say(r.m)} kg on each beam. The blocks must be tied to the beam. Sand bags and water drums are not safe counterweights, because they can leak.`,
  ],

  refs: ['Construction safety: suspended platforms'],

  // Hand-solved: 4(6)(0.6)/4 = 3.6 kN = 366.972 kg.
  reference_instance: { vars: { P: 6, o: 0.6, b: 4 }, answers: ['367'] },

  status: 'verified',
  bank_version: null,
};
