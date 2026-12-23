// MSTE-SURV-HORIZON-001 — light seen over the sea: greatest distance with curvature and refraction.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { seaHorizon } from '../../../js/models/seaHorizon.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-HORIZON-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.leveling',
  archetype: 'Light seen over the sea: greatest distance with curvature and refraction',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    h1: { min: 1.5, max: 15, step: 0.5, unit: 'm' },
    h2: { min: 15, max: 80, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the heights differ', test: (v) => v.h2 >= 2 * v.h1 },
  ],

  stem: 'An observer on a ship has the eyes {h1} m above the sea. A light on the coast is {h2} m above the sea. The combined effect of the earth’s curvature and refraction is h = 0.0675K², with h in meters and K in kilometers.',

  figure: null,
  model: seaHorizon,
  live: null,

  items: [
    {
      ask: 'From what greatest distance can the observer see the light, just visible on the horizon?',
      pick: 'K', unit: 'km', sig: 3,
      distractors: [
        { name: 'leftOutEye', value: (v, r) => r.K2 },
        { name: 'addedHeights', value: (v, r) => Math.sqrt((v.h1 + v.h2) / 0.0675) },
        { name: 'subtractedDistances', value: (v, r) => r.K2 - r.K1 },
        { name: 'subtractedHeights', value: (v, r) => Math.sqrt((v.h2 - v.h1) / 0.0675) },
        { name: 'gaveHorizonOfObserver', value: (v, r) => r.K1 },
        { name: 'usedCurvatureOnly', value: (v, r) => Math.sqrt(v.h1 / 0.0785) + Math.sqrt(v.h2 / 0.0785) },
        { name: 'doubledLight', value: (v, r) => 2 * r.K2 },
      ],
    },
  ],

  solution: (v, r) => [
    `The line of sight touches the sea at the horizon, so the two distances are found one by one and added.`,
    `Observer to horizon: √(${v.h1}/0.0675) = ${g(r.K1)} km. Horizon to light: √(${v.h2}/0.0675) = ${g(r.K2)} km.`,
    `Distance: ${g(r.K1)} + ${g(r.K2)} = ${say(r.K)} km.`,
  ],

  refs: ['Surveying: curvature and refraction, distance to the horizon'],

  // Hand-solved: √(3/0.0675) = 6.667; √(27/0.0675) = 20; 26.7.
  reference_instance: { vars: { h1: 3, h2: 27 }, answers: ['26.7'] },

  status: 'verified',
  bank_version: null,
};
