// MSTE-SAFE-ARREST-001 — fall arrest: mean force on the worker while the lanyard stops the fall.
// Single item. Original scenario and wording (ROADMAP §3).
import { fallForce } from '../../../js/models/fallForce.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-ARREST-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Fall arrest: mean force on the worker while the lanyard stops the fall',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 65, max: 120, step: 5, unit: 'kg' },
    h: { min: 0.8, max: 1.8, step: 0.1, unit: 'm' },
    d: { min: 0.5, max: 1.1, step: 0.1, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A worker with a mass of {m} kg, tools included, falls from a beam. The worker falls freely for {h} m before the lanyard is tight, and then the shock absorber tears open and stops the fall in another {d} m. Use g = 9.81 m/s².',

  figure: null,
  model: fallForce,
  live: null,

  items: [
    {
      ask: 'Determine the mean force of the lanyard on the worker while it stops the fall.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutWeight', value: (v, r) => (r.W * v.h) / v.d },
        { name: 'invertedRatio', value: (v, r) => (r.W * (v.h + v.d)) / v.h },
        { name: 'doubledForSudden', value: (v, r) => 2 * r.F },
        { name: 'subtractedWeight', value: (v, r) => (r.W * v.h) / v.d - r.W },
        { name: 'weightTwice', value: (v, r) => r.F + r.W },
        { name: 'leftOutHalf', value: (v, r) => r.W * (1 + (2 * v.h) / v.d) },
      ],
      valid: (x, v, r) => x > r.W * 1.02 && Math.abs(x - r.F) >= 0.05 * r.F,
    },
  ],

  solution: (v, r) => [
    `Weight: W = ${v.m}(9.81)/1000 = ${g(r.W)} kN.`,
    `The worker is at rest at the start and at the end, so the work of the weight equals the work of the lanyard: ${g(r.W)}(${v.h} + ${v.d}) = F(${v.d}).`,
    `F = ${g(r.W * (v.h + v.d))}/${v.d} = ${say(r.F)} kN.`,
  ],

  refs: ['Occupational safety: personal fall arrest systems', 'Dynamics: work and energy'],

  // Hand-solved: 0.8829(2.5)/1 = 2.21.
  reference_instance: { vars: { m: 90, h: 1.5, d: 1 }, answers: ['2.21'] },

  status: 'verified',
  bank_version: null,
};
