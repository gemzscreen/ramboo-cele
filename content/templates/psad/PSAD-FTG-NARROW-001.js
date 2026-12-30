// PSAD-FTG-NARROW-001 — footing along a lot line with fixed width: length, moment, bars in the middle band.
// Situation. Original scenario and wording (ROADMAP §3).
import { narrowFooting } from '../../../js/models/narrowFooting.js';
import { figNarrowFooting } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-NARROW-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.isolated-footings',
  archetype: 'Footing along a lot line with fixed width: length, moment, bars in the middle band',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 400, max: 1000, step: 50, unit: 'kN' },
    Lv: { min: 250, max: 700, step: 50, unit: 'kN' },
    q: { min: 140, max: 260, step: 10, unit: 'kPa' },
    B: { min: 1.5, max: 2.2, step: 0.1, unit: 'm' },
    Lf: { min: 2.6, max: 4.4, step: 0.1, unit: 'm' },
    c: { min: 0.3, max: 0.5, step: 0.05, unit: 'm' },
    As: { min: 1800, max: 3400, step: 100, unit: 'mm²' },
  },
  constraints: [
    { rule: 'the length as built is enough and not wasteful', test: (v) => { let r; try { r = narrowFooting(v); } catch { return false; } return v.Lf >= r.Lmin && v.Lf <= r.Lmin + 0.25; } },
    { rule: 'the length is 1.4 to 2.2 times the width', test: (v) => v.Lf >= 1.4 * v.B && v.Lf <= 2.2 * v.B },
  ],

  stem: 'A lot line limits the width of a rectangular footing to {B} m. The footing carries a square column, {c} m on a side, at its center. The column brings a dead load of {D} kN and a live load of {Lv} kN. The soil may take a net pressure of {q} kPa under service loads. The footing is built {Lf} m long. For strength use U = 1.2D + 1.6L. The footing is given {As:comma} mm² of steel in all in the short direction.',

  figure: figNarrowFooting,
  model: narrowFooting,
  live: null,

  items: [
    {
      ask: 'Determine the least length of the footing from the pressure on the soil.',
      pick: 'Lmin', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedFactoredLoads', value: (v, r) => (1.2 * v.D + 1.6 * v.Lv) / (v.q * v.B) },
        { name: 'madeItSquare', value: (v, r) => Math.sqrt((v.D + v.Lv) / v.q) },
        { name: 'leftOutLiveLoad', value: (v, r) => v.D / (v.q * v.B) },
        { name: 'addedColumn', value: (v, r) => r.Lmin + v.c },
        { name: 'tookOutColumn', value: (v, r) => r.Lmin - v.c },
      ],
    },
    {
      ask: 'Determine the factored moment in the long direction at the face of the column, over the full width.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'tookItAtCenter', value: (v, r) => (r.qu * v.B * (v.Lf / 2) ** 2) / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Mu },
        { name: 'gaveOneMeter', value: (v, r) => r.Mu / v.B },
        { name: 'usedServiceLoads', value: (v, r) => (r.Mu * (v.D + v.Lv)) / (1.2 * v.D + 1.6 * v.Lv) },
        { name: 'usedAllowablePressure', value: (v, r) => (r.Mu * v.q) / r.qu },
        { name: 'usedShortDirection', value: (v, r) => (r.qu * v.Lf * ((v.B - v.c) / 2) ** 2) / 2 },
      ],
    },
    {
      ask: 'How much of the steel in the short direction must be placed in the middle band, whose width equals the width of the footing?',
      pick: 'Ab', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedWidthShare', value: (v, r) => (v.As * v.B) / v.Lf },
        { name: 'spreadAll', value: (v, r) => v.As },
        { name: 'usedOneInPlaceOfTwo', value: (v, r) => r.Ab / 2 },
        { name: 'gaveOuterSteel', value: (v, r) => v.As - r.Ab },
        { name: 'invertedRatio', value: (v, r) => (v.As * 2 * r.beta) / (r.beta + 1) / 2 },
        { name: 'usedClearRatio', value: (v, r) => (2 * v.As) / ((v.Lf - v.c) / (v.B - v.c) + 1) },
      ],
      valid: (x, v) => x <= v.As,
    },
  ],

  solution: (v, r) => [
    `Least length: (${v.D} + ${v.Lv})/[${v.q}(${v.B})] = ${say(r.Lmin)} m. A design rounds this up, and the ${v.Lf} m as built is enough.`,
    `Factored pressure: [1.2(${v.D}) + 1.6(${v.Lv})]/[${v.B}(${v.Lf})] = ${g(r.qu)} kPa.`,
    `The footing reaches (${v.Lf} − ${v.c})/2 = ${g((v.Lf - v.c) / 2)} m past the face of the column in the long direction.`,
    `M<sub>u</sub> = ${g(r.qu)}(${v.B})(${g((v.Lf - v.c) / 2)})²/2 = ${say(r.Mu)} kN·m.`,
    `Ratio of the sides: β = ${v.Lf}/${v.B} = ${g(r.beta)}. Share in the middle band: 2/(β + 1) = ${g(r.g)}.`,
    `Steel in the band: ${g(r.g)}(${v.As}) = ${say(r.Ab)} mm². The rest is spread evenly over the two outer parts.`,
  ],

  refs: ['NSCP 2015 Section 413.3.3.3: steel in the short direction of rectangular footings', 'NSCP 2015 Section 413.2.7.1: critical section for moment'],

  // Hand-solved: 950/[200(1.6)] = 2.97; 1280/5.12 = 250; 250(1.6)(1.4)²/2 = 392; 2/3 of 3200 = 2133.
  reference_instance: { vars: { D: 600, Lv: 350, q: 200, B: 1.6, Lf: 3.2, c: 0.4, As: 3200 }, answers: ['2.97', '392', '2130'] },

  status: 'verified',
  bank_version: null,
};
