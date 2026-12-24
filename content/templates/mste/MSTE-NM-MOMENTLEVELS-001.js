// MSTE-NM-MOMENTLEVELS-001 — bending moment from three measured deflections: second difference.
// Single item. Original scenario and wording (ROADMAP §3).
import { momentFromLevels } from '../../../js/models/momentFromLevels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-MOMENTLEVELS-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-calculus',
  archetype: 'Bending moment from three measured deflections: second difference',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    K: { min: 20, max: 120, step: 5, unit: 'MN·m²' },
    h: { min: 1, max: 2.5, step: 0.25, unit: 'm' },
    y1: { min: 4, max: 14, step: 0.1, unit: 'mm' },
    y2: { min: 6, max: 18, step: 0.1, unit: 'mm' },
    y3: { min: 6, max: 18, step: 0.1, unit: 'mm' },
  },
  constraints: [
    { rule: 'three points on one side of the span', test: (v) => v.y2 >= v.y1 + 0.8 && v.y3 >= v.y2 - 1.2 && v.y3 <= v.y2 + 1.6 && v.y3 !== v.y2 },
    { rule: 'a common moment', test: (v) => { let r; try { r = momentFromLevels(v); } catch { return false; } return r.d >= 0.4 && r.M >= 20 && r.M <= 160; } },
  ],

  stem: 'During a load test, the deflections of a beam are measured at three points {h} m apart. They are {y1} mm, {y2} mm and {y3} mm, all downward. The stiffness EI of the beam is {K} MN·m², the same everywhere.',

  figure: null,
  model: momentFromLevels,
  live: null,

  items: [
    {
      ask: 'Estimate the bending moment at the middle point from the second difference of the deflections.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'spacingNotSquared', value: (v, r) => (v.K * r.d) / v.h },
        { name: 'halfTaylor', value: (v, r) => r.M / 2 },
        { name: 'wholeSpacing', value: (v, r) => r.M / 4 },
        { name: 'firstDifference', value: (v, r) => (v.K * (v.y2 - v.y1)) / (v.h * v.h) },
        { name: 'slopeOfEnds', value: (v, r) => (v.K * Math.abs(v.y3 - v.y1)) / (2 * v.h) },
        { name: 'lastDifference', value: (v, r) => (v.K * Math.abs(v.y3 - v.y2)) / (v.h * v.h) },
        { name: 'twice', value: (v, r) => 2 * r.M },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
  ],

  solution: (v, r) => [
    `The curvature of the beam is about the second difference of the deflections, divided by the square of the distance: [2(${v.y2}) − ${v.y1} − ${v.y3}]/${v.h}² = ${g(r.d)}/${g(v.h * v.h)} = ${g(r.d / (v.h * v.h))} mm/m². M = EI × curvature = ${v.K}(${g(r.d / (v.h * v.h))}) = ${say(r.M)} kN·m, because MN times mm is kN·m. The beam sags at this point. Small errors in the readings change the second difference a lot, so the deflections must be measured very accurately.`,
  ],

  refs: ['Numerical methods: finite differences, M = EIy″'],

  // Hand-solved: 60 MN m^2, 1.5 m, 7.2, 10.4 and 11.5 mm: 2.1 mm: 60 x 2.1/2.25 = 56.
  reference_instance: { vars: { K: 60, h: 1.5, y1: 7.2, y2: 10.4, y3: 11.5 }, answers: ['56.0'] },

  status: 'verified',
  bank_version: null,
};
