// HGE-SLOPE-TOEBERM-001 — slip circle in clay: safety, weight of a berm at the toe, effect of a load on the crest.
// Situation. Original scenario and wording (ROADMAP §3).
import { toeBerm } from '../../../js/models/toeBerm.js';
import { figToeBerm } from '../../../js/figures/pilesAndBerms.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SLOPE-TOEBERM-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.finite-slopes',
  archetype: 'Slip circle in clay: safety, weight of a berm at the toe, effect of a load on the crest',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    c: { min: 15, max: 40, step: 1, unit: 'kPa' },
    r: { min: 8, max: 16, step: 0.5, unit: 'm' },
    a: { min: 70, max: 105, step: 5, unit: '°' },
    W: { min: 500, max: 2000, step: 20, unit: 'kN' },
    d: { min: 3, max: 6, step: 0.25, unit: 'm' },
    b: { min: 4, max: 9, step: 0.5, unit: 'm' },
    F: { min: 1.4, max: 1.5, step: 0.1, unit: '' },
    q: { min: 40, max: 150, step: 10, unit: 'kN' },
    s: { min: 5, max: 11, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the arms fit the circle', test: (v) => v.d >= 0.28 * v.r && v.d <= 0.5 * v.r && v.b >= 0.35 * v.r && v.b <= 0.65 * v.r && v.s >= 0.55 * v.r && v.s <= 0.75 * v.r },
    { rule: 'berm and trucks both stand above the arc', test: (v) => ((Math.asin(v.b / v.r) + Math.asin(v.s / v.r)) * 180) / Math.PI <= v.a - 3 },
    { rule: 'the soil is not too heavy', test: (v) => v.W <= 20 * (((v.r * v.r) / 2) * ((v.a * Math.PI) / 180 - Math.sin((v.a * Math.PI) / 180)) + (v.r * Math.sin((v.a * Math.PI) / 360)) ** 2) },
    { rule: 'the safety is 1.05 to 1.32', test: (v) => { let r; try { r = toeBerm(v); } catch { return false; } return r.F0 >= 1.05 && r.F0 <= 1.32 && r.Fq >= 0.8 && r.F0 / r.Fq >= 1.05; } },
  ],

  stem: 'A slope in clay is studied along a slip circle with a radius of {r} m. The arc has an angle of {a}° at its center. The undrained strength of the clay is {c} kPa. The soil above the arc weighs {W} kN for each meter of slope, and its weight acts {d} m to the side of the center of the circle.',

  figure: figToeBerm,
  model: toeBerm,
  live: null,

  items: [
    {
      ask: 'Determine the safety factor of the slope.',
      pick: 'F0', unit: '', sig: 3,
      distractors: [
        { name: 'degreesAsArc', value: (v, r) => (v.c * v.r * v.a) / r.D },
        { name: 'chord', value: (v, r) => (2 * v.c * v.r ** 2 * Math.sin((v.a * Math.PI) / 360)) / r.D },
        { name: 'inverted', value: (v, r) => 1 / r.F0 },
        { name: 'forces', value: (v, r) => (v.c * v.r * v.a * Math.PI) / (180 * v.W) },
        { name: 'halfCircle', value: (v, r) => (180 * r.F0) / v.a },
        { name: 'usedDiameter', value: (v, r) => 2 * r.F0 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F0) >= 0.02 * r.F0,
    },
    {
      ask: 'A berm of heavy stones is placed on the ground at the toe. Its weight acts {b} m to the other side of the center, and it does not change the strength of the arc. Subtract its moment from the driving moment. What weight of berm for each meter of slope gives a safety of {F}?',
      pick: 'Wb', unit: 'kN', sig: 3,
      distractors: [
        { name: 'moreResistance', value: (v, r) => (v.F * r.D - r.R) / v.b },
        { name: 'sameArm', value: (v, r) => (r.D - r.R / v.F) / v.d },
        { name: 'radius', value: (v, r) => (r.D - r.R / v.F) / v.r },
        { name: 'noSafety', value: (v, r) => (r.R - r.D) / v.b },
        { name: 'bothArms', value: (v, r) => (r.D - r.R / v.F) / (v.b + v.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Wb) >= 0.03 * r.Wb,
    },
    {
      ask: 'Before the berm is built, a row of loaded trucks puts a line load of {q} kN for each meter on the crest, {s} m from the center on the side of the slide. What is the safety factor now?',
      pick: 'Fq', unit: '', sig: 3,
      distractors: [
        { name: 'addedResistance', value: (v, r) => (r.R + v.q * v.s) / r.D },
        { name: 'noArm', value: (v, r) => r.R / (r.D + v.q) },
        { name: 'weightArm', value: (v, r) => r.R / (r.D + v.q * v.d) },
        { name: 'subtracted', value: (v, r) => r.R / (r.D - v.q * v.s) },
        { name: 'radius', value: (v, r) => r.R / (r.D + v.q * v.r) },
        { name: 'fromResistance', value: (v, r) => (r.R - v.q * v.s) / r.D },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fq) >= 0.015 * r.Fq,
    },
  ],

  solution: (v, r) => [
    `The strength acts along the arc at the distance r: M<sub>R</sub> = cr²θ = ${v.c}(${v.r})²(${v.a}π/180) = ${g(r.R)} kN·m. The weight drives the slide: M<sub>D</sub> = ${v.W}(${v.d}) = ${g(r.D)} kN·m. F = ${g(r.R)}/${g(r.D)} = ${say(r.F0)}.`,
    `The berm takes part of the driving moment away: ${g(r.R)}/(${g(r.D)} − ${v.b}W<sub>b</sub>) = ${v.F}. ${v.b}W<sub>b</sub> = ${g(r.D)} − ${g(r.R / v.F)}, so W<sub>b</sub> = ${say(r.Wb)} kN for each meter. The berm must not be dug away later, and other slip circles must be checked too.`,
    `The load adds ${v.q}(${v.s}) = ${g(v.q * v.s)} kN·m to the driving moment. F = ${g(r.R)}/(${g(r.D)} + ${g(v.q * v.s)}) = ${say(r.Fq)}.${r.Fq < 1 ? ' The slope would fail, so the trucks must stay away from the edge.' : ''}`,
  ],

  refs: ['Geotechnical engineering: slip circle, undrained strength'],

  // Hand-solved: 25(100)(pi/2) = 3926.99; 860(4) = 3440: 1.14157; (3440 - 2617.99)/5 = 164.40; 3440 + 60(7) = 3860: 1.01736.
  reference_instance: { vars: { c: 25, r: 10, a: 90, W: 860, d: 4, b: 5, F: 1.5, q: 60, s: 7 }, answers: ['1.14', '164', '1.02'] },

  status: 'verified',
  bank_version: null,
};
