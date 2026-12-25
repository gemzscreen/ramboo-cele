// MSTE-SAFE-OXYGEN-001 — argon that leaks into a tank: time until the oxygen is too low.
// Single item. Original scenario and wording (ROADMAP §3).
import { argonLeak } from '../../../js/models/argonLeak.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-OXYGEN-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Argon that leaks into a tank: time until the oxygen is too low',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    V: { min: 3, max: 16, step: 0.5, unit: 'm³' },
    Q: { min: 8, max: 30, step: 1, unit: 'L/min' },
  },
  constraints: [
  ],

  stem: 'A welder’s hose leaks argon into a tank of {V} m³, at {Q} L/min. The tank first holds fresh air with 20.9% oxygen. The argon mixes at once with the air, and the same volume of the mixture leaves through the open cover. No one may work in air with less than 19.5% oxygen.',

  figure: null,
  model: argonLeak,
  live: null,

  items: [
    {
      ask: 'After how many minutes does the oxygen fall to this limit?',
      pick: 't', unit: 'min', sig: 3,
      distractors: [
        { name: 'noMixing', value: (v, r) => (1000 * v.V * (20.9 - 19.5)) / (20.9 * v.Q) },
        { name: 'ofTheLimit', value: (v, r) => (1000 * v.V * (20.9 - 19.5)) / (19.5 * v.Q) },
        { name: 'commonLogarithm', value: (v, r) => r.t / Math.LN10 },
        { name: 'percentOfVolume', value: (v, r) => (1000 * v.V * 0.014) / v.Q },
        { name: 'twice', value: (v, r) => 2 * r.t },
        { name: 'oneChangeOfAir', value: (v, r) => (1000 * v.V) / v.Q },
        { name: 'half', value: (v, r) => r.t / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `Let c be the share of oxygen. No oxygen comes in, and ${v.Q} L/min of the mixture leaves: ${g(1000 * v.V)}(dc/dt) = −${v.Q}c. So c = 20.9e<sup>−${v.Q}t/${1000 * v.V}</sup>.`,
    `t = (${1000 * v.V}/${v.Q}) ln(20.9/19.5) = ${g((1000 * v.V) / v.Q)}(0.069335) = ${say(r.t)} min.`,
    `Argon has no smell, and it is heavier than air, so in a real tank it gathers at the bottom, where the danger can come sooner. Close the bottles outside, and measure the oxygen before and during the work.`,
  ],

  refs: ['Occupational safety: confined spaces', 'Differential equations: mixing'],

  // Hand-solved: 400 ln(1.0717949) = 400(0.0693347) = 27.734.
  reference_instance: { vars: { V: 8, Q: 20 }, answers: ['27.7'] },

  status: 'verified',
  bank_version: null,
};
