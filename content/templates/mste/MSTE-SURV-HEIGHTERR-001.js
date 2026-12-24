// MSTE-SURV-HEIGHTERR-001 — probable error of a height from the errors of a distance and an angle.
// Single item. Original scenario and wording (ROADMAP §3).
import { towerHeightError } from '../../../js/models/towerHeightError.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-HEIGHTERR-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.measurements-errors',
  archetype: 'Probable error of a height from the errors of a distance and an angle',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 60, max: 150, step: 5, unit: 'm' },
    q: { min: 25, max: 45, step: 1, unit: '°' },
    eD: { min: 10, max: 40, step: 5, unit: 'mm' },
    eq: { min: 10, max: 50, step: 5, unit: '″' },
  },
  constraints: [
    { rule: 'both errors matter', test: (v) => { const f = (v.q * Math.PI) / 180; const k = (1000 * v.D * v.eq * Math.PI) / 648000 / Math.cos(f) ** 2 / (v.eD * Math.tan(f)); return k >= 0.4 && k <= 2.5; } },
  ],

  stem: 'The top of a tower is sighted from a horizontal distance of {D} m with a probable error of ±{eD} mm. The vertical angle from the instrument to the top is {q}° with a probable error of ±{eq}″. The two errors are independent. The height above the instrument is h = D tan θ.',

  figure: null,
  model: towerHeightError,
  live: null,

  items: [
    {
      ask: 'Determine the probable error of this height.',
      pick: 'E', unit: 'mm', sig: 3,
      distractors: [
        { name: 'added', value: (v, r) => r.a + r.b },
        { name: 'distanceOnly', value: (v, r) => r.a },
        { name: 'angleOnly', value: (v, r) => r.b },
        { name: 'leftOutSecant', value: (v, r) => Math.hypot(r.a, 1000 * v.D * r.w) },
        { name: 'leftOutTangent', value: (v, r) => Math.hypot(v.eD, r.b) },
        { name: 'subtracted', value: (v, r) => Math.abs(r.a - r.b) },
        { name: 'secantOnce', value: (v, r) => Math.hypot(r.a, r.b * Math.cos((v.q * Math.PI) / 180)) },
        { name: 'mean', value: (v, r) => (r.a + r.b) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.03 * r.E,
    },
  ],

  solution: (v, r) => [
    `From the distance: tan ${v.q}° (${v.eD}) = ${g(r.a)} mm.`,
    `From the angle: ${v.eq}″ = ${g(r.w * 1e6)} × 10⁻⁶ rad. The derivative of D tan θ with respect to θ is D/cos²θ: ${v.D * 1000}(${g(r.w * 1e6)} × 10⁻⁶)/cos² ${v.q}° = ${g(r.b)} mm.`,
    `The two errors are independent: √(${g(r.a)}² + ${g(r.b)}²) = ±${say(r.E)} mm.`,
  ],

  refs: ['Surveying: propagation of errors'],

  // Hand-solved: root of 30^2 and 19.39^2.
  reference_instance: { vars: { D: 100, q: 45, eD: 30, eq: 20 }, answers: ['35.7'] },

  status: 'verified',
  bank_version: null,
};
