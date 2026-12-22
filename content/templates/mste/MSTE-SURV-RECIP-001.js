// MSTE-SURV-RECIP-001 — reciprocal levelling across a river.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { reciprocalLevel } from '../../../js/models/reciprocalLevel.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-SURV-RECIP-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.leveling',
  archetype: 'Reciprocal levelling: true difference in elevation of two points across a river',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a1: { min: 1.1, max: 1.7, step: 0.05, unit: 'm' },
    b1: { min: 2.1, max: 2.9, step: 0.05, unit: 'm' },
    a2: { min: 0.8, max: 1.6, step: 0.05, unit: 'm' },
    b2: { min: 1.6, max: 2.6, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the two differences are 0.1 to 0.3 m apart, the far reading being too high', test: (v) => { const r = reciprocalLevel(v); return r.error >= 0.05 && r.error <= 0.15 && r.d2 >= 0.4; } },
  ],

  stem: 'Levels are carried across a wide river between points A and B. With the instrument close to A the rod readings are {a1} m at A and {b1} m at B. It is then moved close to B, and the readings are {a2} m at A and {b2} m at B. The line of sight is slightly out of adjustment, but it stays the same for both set-ups.',

  figure: null,
  model: reciprocalLevel,
  live: null,

  items: [
    {
      ask: 'By how much is B lower than A?',
      pick: 'diff', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedFirstSetupOnly', value: (v, r) => r.d1 },
        { name: 'usedSecondSetupOnly', value: (v, r) => r.d2 },
        { name: 'gaveTheCollimationError', value: (v, r) => r.error },
        { name: 'addedTheTwoDifferences', value: (v, r) => r.d1 + r.d2 },
        { name: 'subtractedErrorAgain', value: (v, r) => r.d2 - r.error },
        { name: 'usedAverageOfFarReadings', value: (v, r) => (v.b1 + v.a2) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Instrument near A: B appears lower by ${v.b1} − ${v.a1} = ${g(r.d1)} m. The long sight to B carries nearly all of the error.`,
    `Instrument near B: B appears lower by ${v.b2} − ${v.a2} = ${g(r.d2)} m. Now the long sight is to A, so the same error enters with the opposite sign.`,
    `The error cancels in the average: (${g(r.d1)} + ${g(r.d2)})/2 = ${f(r.diff)} m.`,
    'The average also removes most of the effect of the curvature of the earth and of refraction.',
  ],

  refs: ['Surveying: reciprocal levelling, difference in elevation = average of the two apparent differences'],

  // Hand-solved: 2.45 - 1.4 = 1.05; 2.05 - 1.2 = 0.85; average 0.950.
  reference_instance: { vars: { a1: 1.4, b1: 2.45, a2: 1.2, b2: 2.05 }, answers: ['0.950'] },

  status: 'verified',
  bank_version: null,
};
