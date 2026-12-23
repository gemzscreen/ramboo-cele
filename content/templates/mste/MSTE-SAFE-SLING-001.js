// MSTE-SAFE-SLING-001 — breaking strength of a two-leg sling.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { slingLeg } from '../../../js/models/slingLeg.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-SAFE-SLING-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Safe lifting: strength of each leg of a two-leg sling',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 20, max: 80, step: 5, unit: 'kN' },
    th: { min: 30, max: 65, step: 5, unit: '°' },
    SF: { min: 5, max: 6, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'angle not equal to 45 degrees, where sine and cosine agree', test: (v) => v.th !== 45 },
  ],

  stem: 'A tower crane lifts a precast wall panel weighing {W} kN with a sling of two equal legs. Each leg makes an angle of {th}° with the horizontal. The lifting plan calls for a safety factor of {SF} against breaking of the wire rope.',

  figure: null,
  model: slingLeg,
  live: null,

  items: [
    {
      ask: 'Determine the least breaking strength that each leg must have.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedCosineOfTheAngle', value: (v, r) => (v.SF * v.W) / (2 * Math.cos((v.th * Math.PI) / 180)) },
        { name: 'ignoredTheAngle', value: (v, r) => (v.SF * v.W) / 2 },
        { name: 'forgotTheSafetyFactor', value: (v, r) => r.T },
        { name: 'putAllTheLoadOnOneLeg', value: (v, r) => 2 * r.B },
        { name: 'multipliedBySine', value: (v, r) => ((v.SF * v.W) / 2) * Math.sin((v.th * Math.PI) / 180) },
      ],
    },
  ],

  solution: (v, r) => [
    `The vertical parts of the two leg tensions carry the load: 2T sin ${v.th}° = ${v.W}, so T = ${g(r.T)} kN.`,
    `Breaking strength needed = ${v.SF}(${g(r.T)}) = ${f(r.B)} kN in each leg.`,
    `The flatter the legs, the larger the tension. This is why riggers avoid sling angles below 30°.`,
  ],

  refs: ['Equilibrium of a two-leg sling: T = W/(2 sin θ)'],

  // Hand-solved: T = 40/(2 sin 60) = 23.094; times 5 = 115.47.
  reference_instance: { vars: { W: 40, th: 60, SF: 5 }, answers: ['115'] },

  status: 'verified',
  bank_version: null,
};
