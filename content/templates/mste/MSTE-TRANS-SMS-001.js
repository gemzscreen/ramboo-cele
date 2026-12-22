// MSTE-TRANS-SMS-001 — space mean speed from spot speeds.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { spaceMeanSpeed } from '../../../js/models/spaceMeanSpeed.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-TRANS-SMS-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-flow',
  archetype: 'Space mean speed of four vehicles from their spot speeds',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    v1: { min: 40, max: 100, step: 5, unit: 'km/h' },
    v2: { min: 40, max: 100, step: 5, unit: 'km/h' },
    v3: { min: 40, max: 100, step: 5, unit: 'km/h' },
    v4: { min: 40, max: 100, step: 5, unit: 'km/h' },
  },
  constraints: [
    { rule: 'time mean speed at least 4% above the space mean speed', test: (v) => { const r = spaceMeanSpeed(v); return r.tms >= 1.04 * r.sms; } },
  ],

  stem: 'A radar gun beside a national road records the speeds of four vehicles passing one point as {v1}, {v2}, {v3} and {v4} km/h. Each vehicle keeps its '
    + 'speed over the next kilometre.',

  figure: null,
  model: spaceMeanSpeed,
  live: null,

  items: [
    {
      ask: 'Determine the space mean speed of the four vehicles.',
      pick: 'sms', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'gaveTimeMeanSpeed', value: (v, r) => r.tms },
        { name: 'averagedFastestAndSlowest', value: (v, r) => (r.sorted[0] + r.sorted[3]) / 2 },
        { name: 'usedSlowestThreeOnly', value: (v, r) => 3 / (1 / r.sorted[0] + 1 / r.sorted[1] + 1 / r.sorted[2]) },
        { name: 'averagedTheTwoMiddleSpeeds', value: (v, r) => (r.sorted[1] + r.sorted[2]) / 2 },
        { name: 'usedFastestThreeOnly', value: (v, r) => 3 / (1 / r.sorted[1] + 1 / r.sorted[2] + 1 / r.sorted[3]) },
      ],
    },
  ],

  solution: (v, r) => [
    'Space mean speed is total distance over total travel time. Over 1 km each vehicle takes 1/u hours, so the mean is harmonic: u<sub>s</sub> = n/Σ(1/u).',
    `Σ(1/u) = 1/${v.v1} + 1/${v.v2} + 1/${v.v3} + 1/${v.v4} = ${g(r.sumInverse)} h.`,
    `u<sub>s</sub> = 4/${g(r.sumInverse)} = ${f(r.sms)} km/h.`,
    `The plain average, ${f(r.tms)} km/h, is the time mean speed. It is always the larger of the two unless all speeds are equal.`,
  ],

  refs: ['Traffic engineering: space mean speed = n/Σ(1/u)'],

  // Hand-solved: 0.025 + 0.0166667 + 0.0125 + 0.0111111 = 0.0652778; 4/0.0652778 = 61.277.
  reference_instance: { vars: { v1: 40, v2: 60, v3: 80, v4: 90 }, answers: ['61.3'] },

  status: 'verified',
  bank_version: null,
};
