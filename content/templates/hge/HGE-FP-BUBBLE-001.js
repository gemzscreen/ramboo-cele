// HGE-FP-BUBBLE-001 — surface tension: pressure in a spray drop, in a soap bubble, rise between two plates.
// Situation. Original scenario and wording (ROADMAP §3).
import { dropAndPlates } from '../../../js/models/dropAndPlates.js';
import { figDropPlates } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-BUBBLE-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.surface-tension',
  archetype: 'Surface tension: pressure in a spray drop, in a soap bubble, rise between two plates',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    st: { min: 0.068, max: 0.076, step: 0.002, unit: 'N/m' },
    d: { min: 0.5, max: 3, step: 0.5, unit: 'mm' },
    sb: { min: 0.024, max: 0.034, step: 0.002, unit: 'N/m' },
    db: { min: 20, max: 60, step: 5, unit: 'mm' },
    g: { min: 0.4, max: 1.5, step: 0.1, unit: 'mm' },
  },
  constraints: [
    { rule: 'the rise is 8 to 40 mm', test: (v) => { let r; try { r = dropAndPlates(v); } catch { return false; } return r.h >= 8 && r.h <= 40; } },
  ],

  stem: 'The surface tension is {st} N/m for clean water and {sb} N/m for soap water. A round drop of clean water {d} mm in diameter hangs in the air of a spray, and a soap bubble {db} mm in diameter floats beside it. Two clean, wide glass plates stand upright in clean water with a gap of {g} mm between them. The contact angle between clean water and glass is 0°. Water weighs 9.81 kN/m³.',

  figure: figDropPlates,
  model: dropAndPlates,
  live: null,

  items: [
    {
      ask: 'By how much is the pressure inside the drop above that of the air?',
      pick: 'pd', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'usedBubble', value: (v, r) => 2 * r.pd },
        { name: 'usedBubbleAndRadius', value: (v, r) => 4 * r.pd },
        { name: 'usedCylinder', value: (v, r) => r.pd / 2 },
        { name: 'usedQuarter', value: (v, r) => r.pd / 4 },
      ],
    },
    {
      ask: 'By how much is the pressure inside the bubble above that of the air?',
      pick: 'pb', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'countedOneSkin', value: (v, r) => r.pb / 2 },
        { name: 'usedCylinderOneSkin', value: (v, r) => r.pb / 4 },
        { name: 'usedRadiusForDiameter', value: (v, r) => 2 * r.pb },
        { name: 'usedCleanWater', value: (v, r) => (8000 * v.st) / v.db },
      ],
    },
    {
      ask: 'How high does the water rise between the plates?',
      pick: 'h', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedTube', value: (v, r) => 2 * r.h },
        { name: 'countedOnePlate', value: (v, r) => r.h / 2 },
        { name: 'usedRadius', value: (v, r) => 4 * r.h },
        { name: 'usedSoapWater', value: (v, r) => (r.h * v.sb) / v.st },
      ],
    },
  ],

  solution: (v, r) => [
    `Half of the drop: the pressure on the circle πd²/4 is held by the skin around the edge πd. So p = 4σ/d = 4(${v.st})/${v.d / 1000} = ${say(r.pd)} Pa.`,
    `A bubble has two skins, one inside and one outside: p = 8σ/d = 8(${v.sb})/${v.db / 1000} = ${say(r.pb)} Pa.`,
    `Between the plates, for each meter of width: two lines of skin hold up the water, 2σ = γgh, with g the gap.`,
    `h = 2(${v.st})/[9810(${v.g / 1000})] = ${g(r.h / 1000)} m = ${say(r.h)} mm. This is half of the rise in a tube as wide as the gap.`,
  ],

  refs: ['Fluid properties: surface tension'],

  // Hand-solved: 0.288/0.002 = 144; 0.208/0.04 = 5.20; 0.144/4.905 = 29.4 mm.
  reference_instance: { vars: { st: 0.072, d: 2, sb: 0.026, db: 40, g: 0.5 }, answers: ['144', '5.20', '29.4'] },

  status: 'verified',
  bank_version: null,
};
