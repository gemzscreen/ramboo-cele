// HGE-HYDRO-DAM-001 — stability of a concrete gravity dam, vertical upstream face, no uplift.
// Situation. Original scenario and wording (ROADMAP §3).
import { gravityDam } from '../../../js/models/gravityDam.js';
import { figGravityDam } from '../../../js/figures/hydraulicWorks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-HYDRO-DAM-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Gravity dam: safety against sliding and overturning, pressure at the toe',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 6, max: 14, step: 1, unit: 'm' },
    a: { min: 1, max: 3, step: 0.5, unit: 'm' },
    B: { min: 4, max: 11, step: 0.5, unit: 'm' },
    d: { min: 5, max: 13.5, step: 0.5, unit: 'm' },
    gc: { min: 23, max: 24, step: 0.5, unit: 'kN/m³' },
    mu: { min: 0.6, max: 0.8, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'water between 0.5 m and 2 m below the crest', test: (v) => v.H - v.d >= 0.5 && v.H - v.d <= 2 },
    { rule: 'base wider than the crest by at least 2 m', test: (v) => v.B - v.a >= 2 },
    { rule: 'safe against sliding and overturning, but not by a wide margin', test: (v) => { const r = gravityDam(v); return r.FSs >= 1.2 && r.FSs <= 2.5 && r.FSo >= 1.5 && r.FSo <= 5; } },
    { rule: 'resultant inside the middle third and off centre by at least 3% of the base', test: (v) => { const r = gravityDam(v); return r.e >= 0.03 * v.B && r.e <= v.B / 6 - 0.02; } },
  ],

  stem: 'A concrete gravity dam {H} m high stores water for a mini-hydro plant. Its upstream face is vertical, the crest is {a} m wide and the base is {B} m wide, '
    + 'so the downstream face slopes from the crest straight to the toe. The water stands {d} m deep behind the dam and there is none downstream. '
    + 'Concrete weighs {gc} kN/m³ and water 9.81 kN/m³, and the coefficient of friction at the base is {mu}. Neglect uplift and consider one metre of dam.',

  figure: figGravityDam,
  model: gravityDam,
  live: null,

  items: [
    {
      ask: 'Determine the factor of safety against sliding.',
      pick: 'FSs', unit: '', sig: 3,
      distractors: [
        { name: 'usedForceAtFullDepthPressure', value: (v, r) => r.FSs / 2 },
        { name: 'gaveWeightOverThrust', value: (v, r) => r.W / r.P },
        { name: 'ignoredTheCrestPart', value: (v, r) => (v.mu * r.W2) / r.P },
        { name: 'tookWaterToTheCrest', value: (v, r) => (v.mu * r.W) / ((9.81 * v.H * v.H) / 2) },
        { name: 'tookSectionAsRectangle', value: (v, r) => (v.mu * v.gc * v.B * v.H) / r.P },
      ],
    },
    {
      ask: 'Determine the factor of safety against overturning about the toe.',
      pick: 'FSo', unit: '', sig: 3,
      distractors: [
        { name: 'tookThrustAtMidDepth', value: (v, r) => r.RM / ((r.P * v.d) / 2) },
        { name: 'tookMomentsAboutTheHeel', value: (v, r) => (r.W1 * (v.a / 2) + r.W2 * (v.a + (v.B - v.a) / 3)) / r.OM },
        { name: 'usedOneThirdArmForTheTriangle', value: (v, r) => (r.W1 * r.x1 + r.W2 * ((v.B - v.a) / 3)) / r.OM },
        { name: 'ignoredTheTriangle', value: (v, r) => (r.W1 * r.x1) / r.OM },
        { name: 'tookWaterToTheCrest', value: (v, r) => r.RM / ((9.81 * v.H ** 3) / 6) },
        { name: 'addedOverturningMoment', value: (v, r) => (r.RM + r.OM) / r.OM },
      ],
    },
    {
      ask: 'Determine the pressure on the foundation at the toe.',
      pick: 'toe', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gavePressureAtTheHeel', value: (v, r) => r.heel },
        { name: 'gaveAveragePressure', value: (v, r) => r.W / v.B },
        { name: 'usedThreeInsteadOfSix', value: (v, r) => (r.W / v.B) * (1 + (3 * r.e) / v.B) },
        { name: 'doubledTheAverage', value: (v, r) => (2 * r.W) / v.B },
        { name: 'usedMomentWithoutWater', value: (v, r) => (r.W / v.B) * (1 + (6 * Math.abs(v.B / 2 - r.RM / r.W)) / v.B) },
      ],
    },
  ],

  solution: (v, r) => [
    `Split the section into a rectangle under the crest and a triangle. W<sub>1</sub> = ${v.gc}(${v.a})(${v.H}) = ${g(r.W1)} kN, with an arm from the toe of ${v.B} − ${v.a}/2 = ${g(r.x1)} m. W<sub>2</sub> = ½(${v.gc})(${g(v.B - v.a)})(${v.H}) = ${g(r.W2)} kN, with an arm of ⅔(${g(v.B - v.a)}) = ${g(r.x2)} m. Total W = ${g(r.W)} kN.`,
    `Water thrust: P = ½γd² = ½(9.81)(${v.d})² = ${g(r.P)} kN, acting ${v.d}/3 m above the base.`,
    `Sliding: FS = μW/P = ${v.mu}(${g(r.W)})/${g(r.P)} = ${f(r.FSs)}.`,
    `Overturning about the toe: RM = ${g(r.W1)}(${g(r.x1)}) + ${g(r.W2)}(${g(r.x2)}) = ${g(r.RM)} kN·m and OM = ${g(r.P)}(${v.d}/3) = ${g(r.OM)} kN·m. FS = RM/OM = ${f(r.FSo)}.`,
    `The resultant meets the base at x = (RM − OM)/W = ${g(r.x)} m from the toe, so e = ${v.B}/2 − ${g(r.x)} = ${g(r.e)} m toward the toe, less than B/6 = ${g(v.B / 6)} m. The whole base is in compression.`,
    `Pressure at the toe: q = (W/B)(1 + 6e/B) = (${g(r.W)}/${v.B})[1 + 6(${g(r.e)})/${v.B}] = ${say(r.toe)} kPa.`,
  ],

  refs: ['Gravity dam: FS sliding = μW/P, FS overturning = RM/OM', 'Base pressure with the resultant in the middle third: q = (W/B)(1 ± 6e/B)'],

  // Hand-solved: W1 = 480 at 5 m, W2 = 480 at 2.6667 m, P = 397.305; FSs = 672/397.305 = 1.691; RM = 3680, OM = 1191.9, FSo = 3.087; x = 2.5918, e = 0.4082; toe = 160(1.4082) = 225.3 kPa.
  reference_instance: { vars: { H: 10, a: 2, B: 6, d: 9, gc: 24, mu: 0.7 }, answers: ['1.69', '3.09', '225'] },

  status: 'verified',
  bank_version: null,
};
