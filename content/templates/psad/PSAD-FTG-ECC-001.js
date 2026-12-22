// PSAD-FTG-ECC-001 — soil pressure under a footing with axial load and moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { eccentricFooting } from '../../../js/models/eccentricFooting.js';
import { figEccentricFooting } from '../../../js/figures/beamsSimple.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-FTG-ECC-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.eccentric-loading',
  archetype: 'Rectangular footing under axial load and moment: eccentricity, largest and smallest soil pressure',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    B: { min: 1.5, max: 3, step: 0.25, unit: 'm' },
    L: { min: 2, max: 4, step: 0.25, unit: 'm' },
    P: { min: 400, max: 1500, step: 50, unit: 'kN' },
    M: { min: 60, max: 400, step: 10, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'longer side in the plane of the moment', test: (v) => v.L >= v.B + 0.25 },
    { rule: 'eccentricity between 4% and 14% of the length', test: (v) => { const k = v.M / v.P / v.L; return k >= 0.04 && k <= 0.14; } },
    { rule: 'average pressure between 80 and 250 kPa', test: (v) => { const a = v.P / (v.B * v.L); return a >= 80 && a <= 250; } },
  ],

  stem: 'A rigid rectangular footing {B} m wide and {L} m long supports the column of a pedestrian overpass. At the underside of the footing the total vertical load, with the weight of the footing and soil included, is {P} kN and the moment is {M} kN·m. '
    + 'The moment acts in the direction of the {L} m side. Assume that the soil pressure varies in a straight line.',

  figure: figEccentricFooting,
  model: eccentricFooting,
  live: null,

  items: [
    {
      ask: 'Determine the eccentricity of the resultant load.',
      pick: 'e', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveKernDistance', value: (v, r) => r.kern },
        { name: 'measuredFromTheEdge', value: (v, r) => v.L / 2 - r.e },
        { name: 'invertedTheRatio', value: (v) => v.P / v.M },
        { name: 'dividedByLength', value: (v, r) => r.e / v.L },
        { name: 'doubledTheEccentricity', value: (v, r) => 2 * r.e },
      ],
    },
    {
      ask: 'Determine the largest pressure on the soil.',
      pick: 'qmax', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'ignoredTheMoment', value: (v, r) => r.avg },
        { name: 'bentAboutTheOtherAxis', value: (v, r) => r.avg + (6 * v.M) / (v.L * v.B * v.B) },
        { name: 'usedFactor12', value: (v, r) => r.avg + 2 * r.bend },
        { name: 'usedTriangularFormula', value: (v, r) => (2 * v.P) / (3 * v.B * (v.L / 2 - r.e)) },
        { name: 'forgotHalfDepth', value: (v, r) => r.avg + r.bend / 2 },
      ],
    },
    {
      ask: 'Determine the smallest pressure on the soil.',
      pick: 'qmin', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'ignoredTheMoment', value: (v, r) => r.avg },
        { name: 'gaveBendingPartOnly', value: (v, r) => r.bend },
        { name: 'forgotHalfDepth', value: (v, r) => r.avg - r.bend / 2 },
        { name: 'bentAboutTheOtherAxis', value: (v, r) => Math.abs(r.avg - (6 * v.M) / (v.L * v.B * v.B)) },
        { name: 'halvedTheAverage', value: (v, r) => r.avg / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Eccentricity: e = M/P = ${v.M}/${v.P} = ${f(r.e)} m. The middle third reaches L/6 = ${g(r.kern)} m from the centre, so the resultant is inside it and the whole base stays in contact.`,
    `Average pressure: P/(BL) = ${v.P}/[${v.B}(${v.L})] = ${g(r.avg)} kPa.`,
    `Pressure from the moment at the two ends: 6M/(BL²) = 6(${v.M})/[${v.B}(${v.L})²] = ${g(r.bend)} kPa.`,
    `Largest: ${g(r.avg)} + ${g(r.bend)} = ${f(r.qmax)} kPa. Smallest: ${g(r.avg)} − ${g(r.bend)} = ${f(r.qmin)} kPa.`,
  ],

  refs: ['Combined axial load and bending: q = P/A ± Mc/I = (P/BL)(1 ± 6e/L), for e ≤ L/6'],

  // Hand-solved: e = 180/900 = 0.2; avg 150; bending 1080/18 = 60; 210 and 90 kPa.
  reference_instance: { vars: { B: 2, L: 3, P: 900, M: 180 }, answers: ['0.200', '210', '90.0'] },

  status: 'verified',
  bank_version: null,
};
