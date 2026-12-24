// MSTE-SAFE-LAMP-001 — night work: light on the ground from one lamp on a mast.
// Single item. Original scenario and wording (ROADMAP §3).
import { workLamp } from '../../../js/models/workLamp.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-LAMP-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Night work: light on the ground from one lamp on a mast',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    I: { min: 6000, max: 30000, step: 1000, unit: 'cd' },
    h: { min: 4, max: 9, step: 0.5, unit: 'm' },
    d: { min: 3, max: 8, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'a useful light of 25 lux or more', test: (v) => { let r; try { r = workLamp(v); } catch { return false; } return r.E >= 25 && r.E <= 400; } },
  ],

  stem: 'For night work, a lamp is fixed on a mast {h} m above level ground. A worker places bars at a spot on the ground that is {d} m from the foot of the mast. The lamp sends {I} candelas toward this spot. Treat the lamp as a point and leave out other light.',

  figure: null,
  model: workLamp,
  live: null,

  items: [
    {
      ask: 'Determine the light that falls on the level ground at this spot.',
      pick: 'E', unit: 'lux', sig: 3,
      distractors: [
        { name: 'leftOutAngle', value: (v, r) => v.I / (r.s * r.s) },
        { name: 'straightBelow', value: (v, r) => v.I / (v.h * v.h) },
        { name: 'usedLevelDistance', value: (v, r) => v.I / (v.d * v.d) },
        { name: 'usedWrongAngle', value: (v, r) => (v.I * v.d) / r.s ** 3 },
        { name: 'usedFirstPower', value: (v, r) => v.I / r.s },
        { name: 'usedSphere', value: (v, r) => v.I / (4 * Math.PI * r.s * r.s) },
        { name: 'angleTwice', value: (v, r) => (v.I * v.h * v.h) / r.s ** 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.03 * r.E,
    },
  ],

  solution: (v, r) => [
    `Distance from the lamp to the spot: √(${v.h}² + ${v.d}²) = ${g(r.s)} m.`,
    `A surface that faces the lamp gets I/s² = ${v.I}/${g(r.s)}² = ${g(v.I / r.s / r.s)} lux.`,
    `The ground is tilted to the beam, so multiply by the cosine of the angle from the vertical, ${v.h}/${g(r.s)} = ${g(v.h / r.s)}: ${say(r.E)} lux. Check this against the level that the safety rules ask for the kind of work.`,
  ],

  refs: ['Construction safety: lighting', 'Physics: inverse square law'],

  // Hand-solved: 213.
  reference_instance: { vars: { I: 15000, h: 6, d: 4.5 }, answers: ['213'] },

  status: 'verified',
  bank_version: null,
};
