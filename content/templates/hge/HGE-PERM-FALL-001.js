// HGE-PERM-FALL-001 — falling-head permeability test: volume of water, coefficient of permeability, time to half the head.
// Situation. Original scenario and wording (ROADMAP §3).
import { fallingHead } from '../../../js/models/fallingHead.js';
import { figFallingHead } from '../../../js/figures/soilWater.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-PERM-FALL-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Falling-head permeability test: volume of water, coefficient of permeability, time to half the head',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 5, max: 12, step: 1, unit: 'mm' },
    D: { min: 70, max: 100, step: 10, unit: 'mm' },
    L: { min: 100, max: 150, step: 10, unit: 'mm' },
    h1: { min: 900, max: 1200, step: 100, unit: 'mm' },
    h2: { min: 400, max: 800, step: 50, unit: 'mm' },
    t: { min: 3, max: 20, step: 1, unit: 'min' },
  },
  constraints: [
    { rule: 'the head falls by 20% to 60%, and not to about one-half', test: (v) => { const k = v.h2 / v.h1; return k >= 0.4 && k <= 0.8 && Math.abs(k - 0.5) > 0.04; } },
    { rule: 'permeability between 0.2 and 8 × 10⁻⁴ cm/s', test: (v) => { const { k } = fallingHead(v); return k >= 0.2 && k <= 8; } },
  ],

  stem: 'A falling-head test is run on a silt sample {D} mm in diameter and {L} mm long. The standpipe has an inside diameter of {d} mm. The head of water across the sample drops from {h1} mm to {h2} mm in {t} minutes.',

  figure: figFallingHead,
  model: fallingHead,
  live: null,

  items: [
    {
      ask: 'Determine the volume of water that passed through the sample in that time.',
      pick: 'V', unit: 'cm³', sig: 3,
      distractors: [
        { name: 'usedSampleArea', value: (v, r) => r.V / r.ratio },
        { name: 'usedDiameterAsRadius', value: (v, r) => 4 * r.V },
        { name: 'usedFinalHead', value: (v, r) => (r.V * v.h2) / (v.h1 - v.h2) },
        { name: 'usedFirstHead', value: (v, r) => (r.V * v.h1) / (v.h1 - v.h2) },
        { name: 'leftOutPiOverFour', value: (v, r) => (4 * r.V) / Math.PI },
      ],
    },
    {
      ask: 'Determine the coefficient of permeability of the silt.',
      pick: 'k', unit: '×10⁻⁴ cm/s', sig: 3,
      distractors: [
        { name: 'usedLogBaseTen', value: (v, r) => r.k / Math.LN10 },
        { name: 'didNotSquareDiameters', value: (v, r) => (r.k * v.D) / v.d },
        { name: 'usedInitialHeadLoss', value: (v, r) => (r.k * (v.h1 - v.h2)) / v.h1 / r.ln },
        { name: 'usedFinalHeadLoss', value: (v, r) => (r.k * (v.h1 - v.h2)) / v.h2 / r.ln },
        { name: 'usedRadiusForOneArea', value: (v, r) => r.k * 4 },
      ],
    },
    {
      ask: 'How long after the start of the test has the head dropped to one-half of its first value?',
      pick: 'thalf', unit: 'min', sig: 3,
      distractors: [
        { name: 'assumedSteadyDrop', value: (v, r) => (v.t * v.h1) / (2 * (v.h1 - v.h2)) },
        { name: 'usedHalfTheTime', value: (v, r) => v.t / 2 },
        { name: 'invertedTheLogs', value: (v, r) => (v.t * r.ln) / Math.LN2 },
        { name: 'usedHeadRatio', value: (v, r) => (v.t * v.h2) / (v.h1 / 2) },
        { name: 'doubledTheTime', value: (v, r) => 2 * v.t },
      ],
    },
  ],

  solution: (v, r) => [
    `Water leaves the standpipe: V = (π/4)(${v.d})²(${v.h1} − ${v.h2}) = ${g(r.V * 1000)} mm³ = ${f(r.V)} cm³.`,
    `k = (aL/At) ln(h₁/h₂). The areas go with the squares of the diameters: a/A = (${v.d}/${v.D})² = ${g(r.ratio)}, and ln(${v.h1}/${v.h2}) = ${g(r.ln)}.`,
    `k = ${g(r.ratio)}(${g(v.L / 10)} cm)(${g(r.ln)})/${v.t * 60} s = ${f(r.k)}×10⁻⁴ cm/s.`,
    `The time goes with the logarithm of the head ratio, so t = ${v.t}(ln 2)/${g(r.ln)} = ${f(r.thalf)} min.`,
  ],

  refs: ['Darcy’s law, falling-head test: k = (aL/At) ln(h₁/h₂)'],

  // Hand-solved: V = 78.54(400)/1000 = 31.4 cm³; k = 0.01(12)(0.5108)/480 = 1.277e-4 cm/s; t = 8(0.6931)/0.5108 = 10.86 min.
  reference_instance: { vars: { d: 10, D: 100, L: 120, h1: 1000, h2: 600, t: 8 }, answers: ['31.4', '1.28', '10.9'] },

  status: 'verified',
  bank_version: null,
};
