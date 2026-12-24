// MSTE-HWY-NIGHTSAG-001 — sag curve at night: shortest length for the headlights.
// Single item. Original scenario and wording (ROADMAP §3).
import { nightSag } from '../../../js/models/nightSag.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-NIGHTSAG-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.geometric-design',
  archetype: 'Sag curve at night: shortest length for the headlights',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    g1: { min: 2, max: 5, step: 0.5, unit: '%' },
    g2: { min: 1.5, max: 5, step: 0.5, unit: '%' },
    S: { min: 85, max: 160, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the curve is longer than the sight distance', test: (v) => { let r; try { r = nightSag(v); } catch { return false; } return r.L >= 1.3 * v.S; } },
  ],

  stem: 'A road goes down at {g1}% and then up at {g2}%, with a parabolic sag curve between them. At night a driver must see {S} m ahead in the light of the headlights. The lamps are 0.60 m above the road, and their beam points 1° above the direction of the road under the car (slope 0.0175). The sight distance is shorter than the curve.',

  figure: null,
  model: nightSag,
  live: null,

  items: [
    {
      ask: 'What is the shortest length of the curve?',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'comfort', value: (v, r) => (r.A * v.S * v.S) / (100 * (Math.sqrt(1.08) + Math.sqrt(0.6)) ** 2) },
        { name: 'longDistance', value: (v, r) => 2 * v.S - (120 + 3.5 * v.S) / r.A },
        { name: 'gradesSubtracted', value: (v, r) => (Math.abs(v.g1 - v.g2) * v.S * v.S) / (120 + 3.5 * v.S) },
        { name: 'leftOutBeam', value: (v, r) => (r.A * v.S * v.S) / 404 },
        { name: 'lampOnly', value: (v, r) => (r.A * v.S * v.S) / (3.5 * v.S) },
        { name: 'sightDistance', value: (v, r) => v.S },
        { name: 'beamDownOnly', value: (v, r) => (r.A * v.S * v.S) / (60 + 3.5 * v.S) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.02 * r.L,
    },
  ],

  solution: (v, r) => [
    `The grade changes by A = ${v.g1} + ${v.g2} = ${r.A}%.`,
    `At the distance S the road has risen AS²/(200L) above the line of the first grade, and the beam has risen 0.60 + 0.0175S. The two are equal in the shortest curve: L = AS²/(120 + 3.5S).`,
    `L = ${r.A}(${v.S})²/[120 + 3.5(${v.S})] = ${say(r.L)} m. Good street lighting makes this limit less important.`,
  ],

  refs: ['Highway engineering: sag vertical curves, headlight sight distance'],

  // Hand-solved: 160.
  reference_instance: { vars: { g1: 3, g2: 3, S: 120 }, answers: ['160'] },

  status: 'verified',
  bank_version: null,
};
