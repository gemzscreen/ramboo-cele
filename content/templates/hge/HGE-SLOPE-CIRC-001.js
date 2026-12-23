// HGE-SLOPE-CIRC-001 — circular slip in soft clay: resisting moment, factor of safety, load the crest can take.
// Situation. Original scenario and wording (ROADMAP §3).
import { undrainedSlip, slipShape } from '../../../js/models/undrainedSlip.js';
import { figSlipCircle } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SLOPE-CIRC-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.finite-slopes',
  archetype: 'Circular slip in soft clay: resisting moment, factor of safety, load the crest can take',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    c: { min: 25, max: 50, step: 5, unit: 'kPa' },
    R: { min: 10, max: 16, step: 1, unit: 'm' },
    th: { min: 70, max: 90, step: 5, unit: '°' },
    W: { min: 600, max: 1500, step: 50, unit: 'kN/m' },
    x: { min: 3, max: 5, step: 0.5, unit: 'm' },
    y: { min: 6, max: 9, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the added load acts between half and 0.7 of the radius from the center, and outside the weight', test: (v) => v.y >= 0.5 * v.R && v.y <= 0.7 * v.R && v.y >= v.x + 1.5 },
    { rule: 'the weight acts within 0.35 of the radius', test: (v) => v.x <= 0.35 * v.R },
    { rule: 'the sliding soil, drawn to scale, weighs 15 to 21 kN/m³ and the added load stands on it', test: (v) => { const s = slipShape(v); return v.W / s.area >= 15 && v.W / s.area <= 21 && v.y <= s.b[0] - 1 && v.y >= s.brow[0]; } },
    { rule: 'the factor of safety is 1.4 to 2', test: (v) => { let r; try { r = undrainedSlip(v); } catch { return false; } return r.FS >= 1.4 && r.FS <= 2; } },
  ],

  stem: 'The stability of a slope in saturated clay is checked for a circular slip, for each meter of its length and without drainage, so the angle of friction is zero. The center of the circle is O, the radius is {R} m and the arc takes a central angle of {th}°. The undrained shear strength of the clay is {c} kPa along the whole arc. The soil above the arc weighs {W} kN/m, and its line of action passes {x} m from the vertical line through O, on the side of the crest. Later, a line load will stand on the crest above the sliding soil, {y} m from the same vertical line.',

  figure: figSlipCircle,
  model: undrainedSlip,
  live: null,

  items: [
    {
      ask: 'Determine the resisting moment about O before the load is added.',
      pick: 'Mr', unit: 'kN·m/m', sig: 3,
      distractors: [
        { name: 'leftOutArm', value: (v, r) => v.c * r.arc },
        { name: 'usedChord', value: (v, r) => 2 * v.c * v.R * v.R * Math.sin((v.th * Math.PI) / 360) },
        { name: 'usedHalfAngle', value: (v, r) => r.Mr / 2 },
        { name: 'usedQuarterCircle', value: (v, r) => (v.c * v.R * v.R * Math.PI) / 2 },
        { name: 'usedUnitAngle', value: (v, r) => v.c * v.R * v.R },
      ],
    },
    {
      ask: 'Determine the factor of safety against the slip before the load is added.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutArmOfWeight', value: (v, r) => r.Mr / (v.W * v.R) },
        { name: 'invertedRatio', value: (v, r) => r.Md / r.Mr },
        { name: 'usedChord', value: (v, r) => (2 * v.c * v.R * v.R * Math.sin((v.th * Math.PI) / 360)) / r.Md },
        { name: 'usedLoadArm', value: (v, r) => r.Mr / (v.W * v.y) },
        { name: 'usedUnitAngle', value: (v, r) => (v.c * v.R * v.R) / r.Md },
        { name: 'usedDiameterForArm', value: (v, r) => 2 * r.FS },
      ],
    },
    {
      ask: 'What line load on the crest brings the factor of safety down to 1.2?',
      pick: 'P', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'usedFactorOfOne', value: (v, r) => (r.Mr - r.Md) / v.y },
        { name: 'usedArmOfWeight', value: (v, r) => (r.Mr / 1.2 - r.Md) / v.x },
        { name: 'dividedDifference', value: (v, r) => (r.Mr - r.Md) / (1.2 * v.y) },
        { name: 'usedRadius', value: (v, r) => (r.Mr / 1.2 - r.Md) / v.R },
        { name: 'usedFactorDifference', value: (v, r) => ((r.FS - 1.2) * v.W * v.x) / v.y },
      ],
    },
  ],

  solution: (v, r) => [
    `Length of the arc: Rθ = ${v.R}(${v.th}π/180) = ${g(r.arc)} m.`,
    `Resisting moment: c(Rθ)R = ${v.c}(${g(r.arc)})(${v.R}) = ${say(r.Mr)} kN·m/m.`,
    `Driving moment: ${v.W}(${v.x}) = ${g(r.Md)} kN·m/m. FS = ${g(r.Mr)}/${g(r.Md)} = ${say(r.FS)}.`,
    `With the load, the driving moment may grow to ${g(r.Mr)}/1.2 = ${g(r.Mr / 1.2)} kN·m/m.`,
    `P = (${g(r.Mr / 1.2)} − ${g(r.Md)})/${v.y} = ${say(r.P)} kN/m.`,
  ],

  refs: ['Undrained (φ = 0) analysis of a circular slip'],

  // Hand-solved: arc 16.755; 30(16.755)(12) = 6031.9; /3400 = 1.774; (5026.5 − 3400)/7 = 232.4.
  reference_instance: { vars: { c: 30, R: 12, th: 80, W: 850, x: 4, y: 7 }, answers: ['6030', '1.77', '232'] },

  status: 'verified',
  bank_version: null,
};
