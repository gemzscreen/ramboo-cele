// MSTE-SAFE-EARPLUG-001 — ear plugs beside a noisy machine: time that a worker may stay.
// Single item. Original scenario and wording (ROADMAP §3).
import { earPlug } from '../../../js/models/earPlug.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-EARPLUG-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Ear plugs beside a noisy machine: time that a worker may stay',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    LA: { min: 98, max: 114, step: 1, unit: 'dBA' },
    R: { min: 15, max: 33, step: 1, unit: 'dB' },
  },
  constraints: [
    { rule: 'the level at the ear is 91 to 104 dBA', test: (v) => { let r; try { r = earPlug(v); } catch { return false; } return r.L >= 91 && r.L <= 104; } },
  ],

  stem: 'A worker drives sheet piles with a vibratory hammer that makes a steady noise of {LA} dBA at the ear. The worker wears ear plugs with a noise reduction rating (NRR) of {R} dB. The noise is measured in dBA, so 7 dB is first taken off the rating, and only half of the rest is counted because plugs seldom fit perfectly. The limit is 90 dBA for 8 hours, and each 5 dBA more cuts the allowed time in half.',

  figure: null,
  model: earPlug,
  live: null,

  items: [
    {
      ask: 'For how many hours in a day may the worker stay at this noise with the plugs?',
      pick: 't', unit: 'h', sig: 3,
      distractors: [
        { name: 'noPlugs', value: (v, r) => r.t0 },
        { name: 'wholeRating', value: (v, r) => 8 / 2 ** ((v.LA - v.R - 90) / 5) },
        { name: 'noSeven', value: (v, r) => 8 / 2 ** ((v.LA - v.R / 2 - 90) / 5) },
        { name: 'noHalf', value: (v, r) => 8 / 2 ** ((v.LA - v.R + 7 - 90) / 5) },
        { name: 'threeRule', value: (v, r) => 8 / 2 ** ((r.L - 90) / 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `The plugs count for (${v.R} − 7)/2 = ${g((v.R - 7) / 2)} dB, so the level behind them is ${v.LA} − ${g((v.R - 7) / 2)} = ${g(r.L)} dBA.`,
    `The allowed time is t = 8/2<sup>(L − 90)/5</sup>.`,
    `t = 8/2<sup>(${g(r.L)} − 90)/5</sup> = ${say(r.t)} hours. Without the plugs it would be ${g(r.t0)} hours. A quieter machine or a screen comes before plugs.`,
  ],

  refs: ['Safety: noise exposure, hearing protection'],

  // Hand-solved: (25 - 7)/2 = 9; 106 - 9 = 97; 8/2^1.4 = 3.0314.
  reference_instance: { vars: { LA: 106, R: 25 }, answers: ['3.03'] },

  status: 'verified',
  bank_version: null,
};
