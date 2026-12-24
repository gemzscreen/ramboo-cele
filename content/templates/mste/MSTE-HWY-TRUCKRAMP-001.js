// MSTE-HWY-TRUCKRAMP-001 — escape ramp for a truck without brakes: length in loose gravel on an upgrade.
// Single item. Original scenario and wording (ROADMAP §3).
import { truckRamp } from '../../../js/models/truckRamp.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-TRUCKRAMP-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.geometric-design',
  archetype: 'Escape ramp for a truck without brakes: length in loose gravel on an upgrade',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 90, max: 140, step: 5, unit: 'km/h' },
    R: { min: 15, max: 25, step: 5, unit: '%' },
    G: { min: 5, max: 14, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A mountain highway needs an escape ramp for trucks that lose their brakes. The ramp rises at {G}% and has a deep bed of loose, round pea gravel. The gravel resists the wheels as much as an upgrade of {R}% would. A runaway truck may enter at {V} km/h. Use V² = 254L(R + G), with V in km/h, L in meters, and R and G as decimals.',

  figure: null,
  model: truckRamp,
  live: null,

  items: [
    {
      ask: 'How long must the ramp be to stop the truck?',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'gravelOnly', value: (v, r) => (100 * v.V * v.V) / (254 * v.R) },
        { name: 'gradeOnly', value: (v, r) => (100 * v.V * v.V) / (254 * v.G) },
        { name: 'downgrade', value: (v, r) => v.R >= 1.3 * v.G ? (100 * v.V * v.V) / (254 * (v.R - v.G)) : 0 },
        { name: 'withBrakes', value: (v, r) => (100 * v.V * v.V) / (254 * (v.R + v.G + 35)) },
        { name: 'noHalf', value: (v, r) => (200 * v.V * v.V) / (254 * (v.R + v.G)) },
        { name: 'brakesOnly', value: (v, r) => (100 * v.V * v.V) / (254 * (35 + v.G)) },
        { name: 'stoppingOnly', value: (v, r) => (0.278 * v.V * 2.5) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `The truck has only the gravel and the upgrade to stop it: R + G = ${v.R / 100} + ${v.G / 100} = ${g((v.R + v.G) / 100)}.`,
    `L = V²/[254(R + G)] = ${v.V}²/[254(${g((v.R + v.G) / 100)})].`,
    `L = ${say(r.L)} m. Without gravel the ramp would need ${g((100 * v.V * v.V) / (254 * v.G))} m, and the truck would roll back.`,
  ],

  refs: ['Highway engineering: truck escape ramps'],

  // Hand-solved: 120^2/(254 x 0.33) = 171.80.
  reference_instance: { vars: { V: 120, R: 25, G: 8 }, answers: ['172'] },

  status: 'verified',
  bank_version: null,
};
