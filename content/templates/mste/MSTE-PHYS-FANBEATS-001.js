// MSTE-PHYS-FANBEATS-001 — two equal fans that hum with beats: speed of the slower one.
// Single item. Original scenario and wording (ROADMAP §3).
import { fanBeats } from '../../../js/models/fanBeats.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-FANBEATS-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Two equal fans that hum with beats: speed of the slower one',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    r: { min: 800, max: 2800, step: 20, unit: 'turns/min' },
    b: { min: 4, max: 10, step: 1, unit: '' },
    k: { min: 1, max: 8, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'a whole number of turns', test: (v) => Math.abs((60 * v.k) / v.b - Math.round((60 * v.k) / v.b)) < 1e-9 },
    { rule: 'the second fan is clearly slower', test: (v) => { let r; try { r = fanBeats(v); } catch { return false; } return r.S <= 0.985 * v.r && r.S >= 0.85 * v.r; } },
  ],

  stem: 'Two equal fans blow air into a tunnel. Each has {b} blades, and the main tone of a fan has as many vibrations a second as blades pass a point in a second. The first fan makes {r} turns a minute. Together the fans hum with {k} beats a second, and the second fan is the slower one.',

  figure: null,
  model: fanBeats,
  live: null,

  items: [
    {
      ask: 'How many turns a minute does the second fan make?',
      pick: 'S', unit: 'turns/min', sig: 3, decimals: 0,
      distractors: [
        { name: 'noBlades', value: (v, r) => v.r - 60 * v.k },
        { name: 'faster', value: (v, r) => v.r + (60 * v.k) / v.b },
        { name: 'halfBeats', value: (v, r) => v.r - (30 * v.k) / v.b },
        { name: 'perSecond', value: (v, r) => v.r - v.k },
        { name: 'twiceBeats', value: (v, r) => v.r - (120 * v.k) / v.b },
        { name: 'percent', value: (v, r) => v.r * (1 - v.k / 100) },
        { name: 'fasterTwice', value: (v, r) => v.r + (120 * v.k) / v.b },
        { name: 'timesBlades', value: (v, r) => v.r - v.k * v.b },
        { name: 'same', value: (v, r) => v.r },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.004 * r.S,
    },
  ],

  solution: (v, r) => [
    `Tone of the first fan: ${v.r}(${v.b})/60 = ${g(r.f)} vibrations a second.`,
    `The beats are the difference of the two tones, so the second has ${g(r.f)} − ${v.k} = ${g(r.f - v.k)} vibrations a second.`,
    `${g(r.f - v.k)}(60)/${v.b} = ${g(r.S)} turns a minute. In this way two engines can be set to the same speed by ear: the beats get slower and stop.`,
  ],

  refs: ['Physics: beats'],

  // Hand-solved: 1200, 6 blades, 4 beats: 1160.
  reference_instance: { vars: { r: 1200, b: 6, k: 4 }, answers: ['1160'] },

  status: 'verified',
  bank_version: null,
};
