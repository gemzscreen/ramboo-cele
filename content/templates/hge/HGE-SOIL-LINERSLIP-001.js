// HGE-SOIL-LINERSLIP-001 — sand on a plastic sheet in the shear box: friction angle, safety of a cover on a slope, slope for a wanted safety.
// Situation. Original scenario and wording (ROADMAP §3).
import { linerSlip } from '../../../js/models/linerSlip.js';
import { figLinerSlip } from '../../../js/figures/bucketsAndRafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-LINERSLIP-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Sand on a plastic sheet in the shear box: friction angle, safety of a cover on a slope, slope for a wanted safety',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 20, max: 60, step: 2, unit: 'kPa' },
    t: { min: 7, max: 30, step: 0.5, unit: 'kPa' },
    b: { min: 8, max: 18, step: 1, unit: '°' },
    F: { min: 1.3, max: 1.6, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'sand on plastic', test: (v) => { let r; try { r = linerSlip(v); } catch { return false; } return r.k >= 0.3 && r.k <= 0.47; } },
    { rule: 'a slope at risk', test: (v) => { let r; try { r = linerSlip(v); } catch { return false; } return r.S >= 1.05 && r.S <= 2.4; } },
  ],

  stem: 'A pond is lined with a smooth plastic sheet, and a layer of dry sand will cover the sheet. In a shear box, sand slides on this sheet when the normal stress is {s} kPa and the shear stress is {t} kPa. There is no adhesion.',

  figure: figLinerSlip,
  model: linerSlip,
  live: null,

  items: [
    {
      ask: 'What is the friction angle between the sand and the sheet?',
      pick: 'a', unit: '°', sig: 3,
      distractors: [
        { name: 'sine', value: (v, r) => (180 / Math.PI) * Math.asin(r.k) },
        { name: 'complement', value: (v, r) => 90 - r.a },
        { name: 'radianSlip', value: (v, r) => (180 / Math.PI) * r.k },
        { name: 'halfAngle', value: (v, r) => r.a / 2 },
        { name: 'principalAngle', value: (v, r) => 45 + r.a / 2 },
        { name: 'ofTheSum', value: (v, r) => (180 / Math.PI) * Math.atan(v.t / (v.s + v.t)) },
        { name: 'double', value: (v, r) => 2 * r.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'The side of the pond slopes at {b}° from the horizontal. What is the factor of safety of the cover against sliding? Take the slope as very long.',
      pick: 'S', unit: '', sig: 3,
      distractors: [
        { name: 'inverted', value: (v, r) => 1 / r.S },
        { name: 'sines', value: (v, r) => Math.sin((r.a * Math.PI) / 180) / Math.sin((v.b * Math.PI) / 180) },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.S },
        { name: 'cosine', value: (v, r) => r.k / Math.cos((v.b * Math.PI) / 180) },
        { name: 'squared', value: (v, r) => r.S * r.S },
        { name: 'half', value: (v, r) => r.S / 2 },
        { name: 'double', value: (v, r) => 2 * r.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'What is the least horizontal distance for each meter of height that gives a factor of safety of {F}?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'noSafety', value: (v, r) => 1 / r.k },
        { name: 'safetyBelow', value: (v, r) => 1 / (r.k * v.F) },
        { name: 'safetySquared', value: (v, r) => (v.F * v.F) / r.k },
        { name: 'slopeAsBuilt', value: (v, r) => 1 / Math.tan((v.b * Math.PI) / 180) },
        { name: 'tangent', value: (v, r) => r.k / v.F },
        { name: 'slopeLength', value: (v, r) => Math.hypot(1, v.F / r.k) },
        { name: 'half', value: (v, r) => r.x / 2 },
        { name: 'double', value: (v, r) => 2 * r.x },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `tan δ = ${v.t}/${v.s} = ${g(r.k)}, so δ = ${say(r.a)}°. Sand on sand usually has about 30° or more, so the smooth sheet is the weak plane.`,
    `On a slope the weight W of the cover pulls with W sin β and presses with W cos β. FS = tan δ/tan β = ${g(r.k)}/tan ${v.b}° = ${say(r.S)}. The thickness of the dry cover does not matter.`,
    `The slope may have tan β = ${g(r.k)}/${v.F} = ${g(r.k / v.F)}. For 1 m of height this is 1/${g(r.k / v.F)} = ${say(r.x)} m of horizontal distance. A sheet with a rough surface gives more friction and allows a steeper side. Water that flows down inside the cover would lower the safety.`,
  ],

  refs: ['Soil mechanics: direct shear test, infinite slope'],

  // Hand-solved: 0.375: 20.556 deg; 0.375/0.249328 = 1.50404; 1.5/0.375 = 4.
  reference_instance: { vars: { s: 40, t: 15, b: 14, F: 1.5 }, answers: ['20.6', '1.50', '4.00'] },

  status: 'verified',
  bank_version: null,
};
