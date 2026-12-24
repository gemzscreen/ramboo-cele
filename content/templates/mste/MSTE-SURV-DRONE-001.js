// MSTE-SURV-DRONE-001 — survey drone: time between two photos.
// Single item. Original scenario and wording (ROADMAP §3).
import { droneShots } from '../../../js/models/droneShots.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-DRONE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.construction-layout',
  archetype: 'Survey drone: time between two photos',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 60, max: 120, step: 5, unit: 'm' },
    w: { min: 8.8, max: 15.6, step: 0.4, unit: 'mm' },
    f: { min: 8, max: 24, step: 1, unit: 'mm' },
    p: { min: 65, max: 85, step: 5, unit: '%' },
    V: { min: 5, max: 12, step: 1, unit: 'm/s' },
  },
  constraints: [
    { rule: 'the camera has time to save each photo', test: (v) => { let r; try { r = droneShots(v); } catch { return false; } return r.t >= 1 && r.t <= 9; } },
  ],

  stem: 'A drone maps a flat site from a height of {H} m, with its camera pointing straight down. The sensor is {w} mm long in the direction of flight, and the focal length is {f} mm. Each photo must overlap the one before it by {p}%. The drone flies at {V} m/s.',

  figure: null,
  model: droneShots,
  live: null,

  items: [
    {
      ask: 'How many seconds may pass between two photos?',
      pick: 't', unit: 's', sig: 3,
      distractors: [
        { name: 'overlapForMove', value: (v, r) => (r.G * v.p) / 100 / v.V },
        { name: 'leftOutOverlap', value: (v, r) => r.G / v.V },
        { name: 'invertedLens', value: (v, r) => ((v.f * v.H) / v.w) * (1 - v.p / 100) / v.V },
        { name: 'halfMove', value: (v, r) => r.t / 2 },
        { name: 'kilometers', value: (v, r) => r.t * 3.6 },
        { name: 'squareSides', value: (v, r) => (v.H * (1 - v.p / 100)) / v.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `Ground in one photo along the flight: ${v.H}(${v.w})/${v.f} = ${g(r.G)} m.`,
    `The part that is new in each photo: ${100 - v.p}%, or ${g(r.B)} m.`,
    `Time: ${g(r.B)}/${v.V} = ${say(r.t)} s.`,
  ],

  refs: ['Surveying: photogrammetry, overlap'],

  // Hand-solved: 100(0.2)/10.
  reference_instance: { vars: { H: 100, w: 12, f: 10, p: 80, V: 8 }, answers: ['3.00'] },

  status: 'verified',
  bank_version: null,
};
