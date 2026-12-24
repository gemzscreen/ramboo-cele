// HGE-PERM-SLUGTEST-001 — falling level in a standpipe: time lag, coefficient of permeability, time to fall to one tenth.
// Situation. Original scenario and wording (ROADMAP §3).
import { slugTest } from '../../../js/models/slugTest.js';
import { figSlugTest } from '../../../js/figures/surgeAndSlurry.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-SLUGTEST-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Falling level in a standpipe: time lag, coefficient of permeability, time to fall to one tenth',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 25, max: 60, step: 5, unit: 'mm' },
    D: { min: 75, max: 150, step: 5, unit: 'mm' },
    L: { min: 1, max: 3, step: 0.1, unit: 'm' },
    h0: { min: 60, max: 150, step: 5, unit: 'cm' },
    h: { min: 15, max: 100, step: 5, unit: 'cm' },
    t: { min: 4, max: 60, step: 1, unit: 'min' },
  },
  constraints: [
    { rule: 'the hole is wider than the pipe', test: (v) => v.D >= 1.6 * v.d },
    { rule: 'the filter is long', test: (v) => 2000 * v.L >= 16 * v.D },
    { rule: 'the level falls to 25 to 60 percent, but not near the time lag', test: (v) => v.h >= 0.25 * v.h0 && v.h <= 0.6 * v.h0 && Math.abs(v.h / v.h0 - 0.368) >= 0.025 },
  ],

  stem: 'An engineer tests a silty soil below the groundwater level. A standpipe {d} mm in inside diameter ends in a sand filter {L} m long in a hole {D} mm in diameter. Water is quickly poured in, so that it stands {h0} cm above its rest level. After {t} minutes it still stands {h} cm above it. The height falls as h = h₀e<sup>−t/T</sup>. For a long filter, k = r² ln(L/R)/(2LT), where r is the radius of the standpipe and R the radius of the hole.',

  figure: figSlugTest,
  model: slugTest,
  live: null,

  items: [
    {
      ask: 'Determine the time lag T.',
      pick: 'T', unit: 'min', sig: 3,
      distractors: [
        { name: 'straightLine', value: (v, r) => (v.t * v.h0) / (v.h0 - v.h) },
        { name: 'logTen', value: (v, r) => v.t / Math.log10(v.h0 / v.h) },
        { name: 'multiplied', value: (v, r) => v.t * Math.log(v.h0 / v.h) },
        { name: 'ratio', value: (v, r) => (v.t * v.h0) / v.h },
        { name: 'inverseRatio', value: (v, r) => (v.t * v.h) / v.h0 },
        { name: 'lostPart', value: (v, r) => v.t / Math.log(v.h0 / (v.h0 - v.h)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the coefficient of permeability of the soil.',
      pick: 'k', unit: '× 10⁻⁶ m/s', sig: 3,
      distractors: [
        { name: 'diameters', value: (v, r) => 4 * r.k },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.k },
        { name: 'usedHoleDiameter', value: (v, r) => (r.k * (r.lg - Math.LN2)) / r.lg },
        { name: 'logTen', value: (v, r) => r.k / Math.LN10 },
        { name: 'holeArea', value: (v, r) => (r.k * v.D * v.D) / (v.d * v.d) },
        { name: 'readingTime', value: (v, r) => (r.k * r.T) / v.t },
        { name: 'noLog', value: (v, r) => r.k / r.lg },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.03 * r.k,
    },
    {
      ask: 'How long after the water was poured in is only one tenth of the first height left?',
      pick: 't9', unit: 'min', sig: 3,
      distractors: [
        { name: 'ninetyPercent', value: (v, r) => 0.9 * r.T },
        { name: 'tenLags', value: (v, r) => 10 * r.T },
        { name: 'threeLags', value: (v, r) => 3 * r.T },
        { name: 'straightLine', value: (v, r) => (0.9 * v.t * v.h0) / (v.h0 - v.h) },
        { name: 'twoLags', value: (v, r) => 2 * r.T },
        { name: 'afterReading', value: (v, r) => r.t9 - v.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t9) >= 0.03 * r.t9,
    },
  ],

  solution: (v, r) => [
    `ln(h₀/h) = ln(${v.h0}/${v.h}) = ${g(Math.log(v.h0 / v.h))}. T = ${v.t}/${g(Math.log(v.h0 / v.h))} = ${say(r.T)} min. After the time T, 37% of the first height is left.`,
    `r = ${v.d / 2} mm, R = ${v.D / 2} mm and ln(L/R) = ln(${v.L}/${v.D / 2000}) = ${g(r.lg)}. k = (${v.d / 2000})²(${g(r.lg)})/[2(${v.L})(${g(60 * r.T)} s)] = ${say(r.k)} × 10⁻⁶ m/s.`,
    `0.1 = e<sup>−t/T</sup>, so t = T ln 10 = 2.303(${g(r.T)}) = ${say(r.t9)} min.`,
  ],

  refs: ['Soil mechanics: permeability tests in boreholes'],

  // Hand-solved: 12/ln(80/35) = 14.516 min = 870.95 s; ln 30 = 3.4012; 625 x 3.4012/(3 x 870.95) = 0.81358; 33.424 min.
  reference_instance: { vars: { d: 50, D: 100, L: 1.5, h0: 80, h: 35, t: 12 }, answers: ['14.5', '0.814', '33.4'] },

  status: 'verified',
  bank_version: null,
};
