// MSTE-NM-SPLINE-001 — natural cubic spline through three levels: level halfway in the first interval.
// Single item. Original scenario and wording (ROADMAP §3).
import { naturalSpline } from '../../../js/models/naturalSpline.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-SPLINE-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.interpolation',
  archetype: 'Natural cubic spline through three levels: level halfway in the first interval',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    y0: { min: 12, max: 40, step: 0.5, unit: 'm' },
    y1: { min: 12, max: 40, step: 0.5, unit: 'm' },
    y2: { min: 12, max: 40, step: 0.5, unit: 'm' },
    h: { min: 20, max: 50, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'the ground bends clearly', test: (v) => { let r; try { r = naturalSpline(v); } catch { return false; } return Math.abs(r.D) >= 8 && Math.abs(r.D) <= 20; } },
  ],

  stem: 'Three points on a line over hilly ground lie {h} m apart. Their ground levels are {y0} m, {y1} m and {y2} m, in this order. A computer draws a natural cubic spline through them: one cubic on each side of the middle point, with the same slope and the same second derivative there, and no second derivative at the two ends.',

  figure: null,
  model: naturalSpline,
  live: null,

  items: [
    {
      ask: 'What level does the spline give halfway between the first and the middle point?',
      pick: 'y', unit: 'm', sig: 4,
      distractors: [
        { name: 'straightLine', value: (v, r) => r.mean },
        { name: 'oneParabola', value: (v, r) => r.mean - r.D / 8 },
        { name: 'wrongSign', value: (v, r) => r.mean + (3 * r.D) / 32 },
        { name: 'halfCorrection', value: (v, r) => r.mean - (3 * r.D) / 64 },
        { name: 'secondInterval', value: (v, r) => (v.y1 + v.y2) / 2 - (3 * r.D) / 32 },
        { name: 'doubleCorrection', value: (v, r) => r.mean - (3 * r.D) / 16 },
        { name: 'forgotFour', value: (v, r) => r.mean - (3 * r.D) / 8 },
        { name: 'parabolaWrongSign', value: (v, r) => r.mean + r.D / 8 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.2,
    },
  ],

  solution: (v, r) => [
    `Let M be the second derivative at the middle point. It is zero at the ends, so the spline equation is 4hM = 6(y₀ − 2y₁ + y₂)/h.`,
    `y₀ − 2y₁ + y₂ = ${v.y0} − 2(${v.y1}) + ${v.y2} = ${g(r.D)} m, so Mh² = 1.5(${g(r.D)}) = ${g(1.5 * r.D)} m.`,
    `Halfway, the spline is the mean of the two levels minus Mh²/16: ${g(r.mean)} − (${g(1.5 * r.D)})/16 = ${formatSig(r.y, 4)} m.`,
  ],

  refs: ['Numerical methods: cubic splines'],

  // Hand-solved: 12 + 0.75 = 12.75.
  reference_instance: { vars: { y0: 10, y1: 14, y2: 10, h: 20 }, answers: ['12.75'] },

  status: 'verified',
  bank_version: null,
};
