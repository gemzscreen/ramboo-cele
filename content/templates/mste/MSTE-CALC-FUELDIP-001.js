// MSTE-CALC-FUELDIP-001 — round fuel tank that lies level: volume from the depth on the dipstick.
// Single item. Original scenario and wording (ROADMAP §3).
import { lyingTank } from '../../../js/models/lyingTank.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-FUELDIP-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Round fuel tank that lies level: volume from the depth on the dipstick',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 1.2, max: 2.4, step: 0.2, unit: 'm' },
    L: { min: 3, max: 7, step: 0.5, unit: 'm' },
    h: { min: 0.3, max: 1, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the tank is between 15 and 45% deep', test: (v) => v.h >= 0.15 * v.D && v.h <= 0.45 * v.D },
  ],

  stem: 'A round steel fuel tank with flat ends lies level. Its inside diameter is {D} m and its inside length is {L} m. The dipstick at the middle shows fuel to a depth of {h} m above the lowest point.',

  figure: null,
  model: lyingTank,
  live: null,

  items: [
    {
      ask: 'How many liters of fuel are in the tank?',
      pick: 'V', unit: 'L', sig: 3,
      distractors: [
        { name: 'byDepth', value: (v, r) => (1000 * Math.PI * v.D * v.L * v.h) / 4 },
        { name: 'rectangle', value: (v, r) => 1000 * v.D * v.L * v.h },
        { name: 'sectorOnly', value: (v, r) => 1000 * v.L * (v.D / 2) ** 2 * Math.acos((v.D / 2 - v.h) / (v.D / 2)) },
        { name: 'emptyPart', value: (v, r) => (1000 * Math.PI * v.D * v.D * v.L) / 4 - r.V },
        { name: 'halfOnly', value: (v, r) => r.V / 2 },
        { name: 'triangle', value: (v, r) => 500 * v.L * v.h * 2 * Math.sqrt(v.h * (v.D - v.h)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `The radius is ${v.D / 2} m, and the fuel surface lies ${g(v.D / 2 - v.h)} m below the center.`,
    `Sector less triangle: A = r² cos⁻¹[(r − h)/r] − (r − h)√(2rh − h²) = ${g(r.A)} m², with the angle in radians.`,
    `V = ${g(r.A)}(${v.L})(1000) = ${say(r.V)} L. Equal steps on the dipstick do not mean equal volumes. That is why such tanks come with a table.`,
  ],

  refs: ['Calculus: area of a segment, volume'],

  // Hand-solved: 614 L for 1 m.
  reference_instance: { vars: { D: 2, L: 5, h: 0.5 }, answers: ['3070'] },

  status: 'verified',
  bank_version: null,
};
