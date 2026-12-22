// MSTE-SURV-CLOSE-001 — length of the closing side of a three-sided traverse.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { closingSide } from '../../../js/models/closingSide.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-SURV-CLOSE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.angles-traverse',
  archetype: 'Three-sided traverse: length of the missing closing side from latitudes and departures',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d1: { min: 100, max: 400, step: 20, unit: 'm' },
    b1: { min: 20, max: 60, step: 5, unit: '°' },
    d2: { min: 100, max: 400, step: 20, unit: 'm' },
    b2: { min: 20, max: 60, step: 5, unit: '°' },
  },
  constraints: [
    { rule: 'closing latitude is at least 15% of the closing departure', test: (v) => { const r = closingSide(v); return Math.abs(r.lat) >= 0.15 * r.dep; } },
  ],

  stem: 'A triangular lot ABC is surveyed for a new health center. Course AB is {d1} m long with a bearing of N {b1}° E, and course BC is {d2} m long with a bearing of '
    + 'S {b2}° E. A pond keeps the crew from measuring the third side, CA.',

  figure: null,
  model: closingSide,
  live: null,

  items: [
    {
      ask: 'Determine the length of side CA.',
      pick: 'length', unit: 'm', sig: 3,
      distractors: [
        { name: 'addedTheLatitudes', value: (v, r) => Math.hypot(r.lat1 - r.lat2, r.dep) },
        { name: 'subtractedTheDepartures', value: (v, r) => Math.hypot(r.lat, r.dep1 - r.dep2) },
        { name: 'assumedRightAngleAtB', value: (v) => Math.hypot(v.d1, v.d2) },
        { name: 'addedTheTwoSides', value: (v) => v.d1 + v.d2 },
        { name: 'swappedSineAndCosine', value: (v, r) => Math.hypot(r.dep1 - r.dep2, r.lat1 - r.lat2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Course AB (N ${v.b1}° E): latitude = +${v.d1} cos ${v.b1}° = +${g(r.lat1)} m; departure = +${v.d1} sin ${v.b1}° = +${g(r.dep1)} m.`,
    `Course BC (S ${v.b2}° E): latitude = −${v.d2} cos ${v.b2}° = −${g(-r.lat2)} m; departure = +${v.d2} sin ${v.b2}° = +${g(r.dep2)} m.`,
    `Sums: latitude ${g(r.lat).replace('-', '−')} m, departure ${g(r.dep)} m. In a closed traverse the third side must cancel both sums.`,
    `CA = √[(${g(r.lat).replace('-', '−')})² + (${g(r.dep)})²] = ${f(r.length)} m.`,
  ],

  refs: ['Surveying: in a closed traverse the latitudes and the departures each add up to zero'],

  // Hand-solved: lat 173.205 - 122.567 = 50.638; dep 100 + 102.846 = 202.846; CA = 209.07.
  reference_instance: { vars: { d1: 200, b1: 30, d2: 160, b2: 40 }, answers: ['209'] },

  status: 'verified',
  bank_version: null,
};
