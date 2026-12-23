// MSTE-CALC-PUMPOUT-001 — work to pump the water out of a round tank.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { pumpOutWork } from '../../../js/models/pumpOutWork.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CALC-PUMPOUT-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Work to pump the water out of a round tank',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 2, max: 5, step: 0.5, unit: 'm' },
    h: { min: 2, max: 5, step: 0.5, unit: 'm' },
    z: { min: 0.5, max: 3, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the depth and the height differ', test: (v) => Math.abs(v.h - v.z) >= 0.5 },
  ],

  stem: 'An upright round tank {D} m in diameter holds fresh water {h} m deep. All of the water is pumped to a spout that is {z} m above the original water surface. Water weighs 9.81 kN/m³. Neglect losses and the speed of the water.',

  figure: null,
  model: pumpOutWork,
  live: null,

  items: [
    {
      ask: 'Determine the work done to empty the tank.',
      pick: 'W', unit: 'kJ', sig: 3,
      distractors: [
        { name: 'usedFullDepth', value: (v, r) => r.weight * (v.z + v.h) },
        { name: 'leftOutHeight', value: (v, r) => (r.weight * v.h) / 2 },
        { name: 'leftOutDepth', value: (v, r) => r.weight * v.z },
        { name: 'usedDiameterAsRadius', value: (v, r) => 4 * r.W },
        { name: 'usedThirdOfDepth', value: (v, r) => r.weight * (v.z + v.h / 3) },
      ],
    },
  ],

  solution: (v, r) => [
    `A thin layer at a depth y below the original surface weighs 9.81(${g(r.A)}) dy and is lifted ${v.z} + y.`,
    `W = 9.81(${g(r.A)}) ∫ (${v.z} + y) dy from 0 to ${v.h} = 9.81(${g(r.A)})[${v.z}(${v.h}) + ${v.h}²/2] = ${say(r.W)} kJ.`,
  ],

  refs: ['Work by integration: W = ∫ γA(z + y) dy'],

  // Hand-solved: 9.81(7.0686)[2(3) + 4.5] = 728.1.
  reference_instance: { vars: { D: 3, h: 3, z: 2 }, answers: ['728'] },

  status: 'verified',
  bank_version: null,
};
