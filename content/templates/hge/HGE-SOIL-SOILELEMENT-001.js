// HGE-SOIL-SOILELEMENT-001 — sand with shear on its level and upright faces: largest principal stress, mobilized friction angle, safety against failure.
// Situation. Original scenario and wording (ROADMAP §3).
import { soilElement } from '../../../js/models/soilElement.js';
import { figSoilElement } from '../../../js/figures/spheresAndHoops.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SOILELEMENT-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.mohr-coulomb',
  archetype: 'Sand with shear on its level and upright faces: largest principal stress, mobilized friction angle, safety against failure',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s: { min: 80, max: 260, step: 10, unit: 'kPa' },
    x: { min: 35, max: 140, step: 5, unit: 'kPa' },
    t: { min: 10, max: 60, step: 2, unit: 'kPa' },
    f: { min: 30, max: 40, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the shear counts', test: (v) => v.t >= 0.12 * (v.s - v.x) && v.t <= 1.1 * (v.s - v.x) },
    { rule: 'earth pressure of a usual size', test: (v) => v.x >= 0.35 * v.s && v.x <= 0.62 * v.s },
    { rule: 'the sand holds with some reserve', test: (v) => { let r; try { r = soilElement(v); } catch { return false; } return r.k >= 1.12 && r.k <= 2.2; } },
  ],

  stem: 'At a point in the sand below a slope the effective stress is {s} kPa on a horizontal plane and {x} kPa on a vertical plane. A shear stress of {t} kPa acts on both planes. The sand has no cohesion, and its effective friction angle is {f}°.',

  figure: figSoilElement,
  model: soilElement,
  live: null,

  items: [
    {
      ask: 'Determine the larger principal effective stress.',
      pick: 'a', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'smaller', value: (v, r) => r.b },
        { name: 'vertical', value: (v, r) => v.s },
        { name: 'added', value: (v, r) => v.s + v.t },
        { name: 'noShear', value: (v, r) => r.C + (v.s - v.x) / 2 + v.t / 2 },
        { name: 'wholeDifference', value: (v, r) => r.C + Math.hypot(v.s - v.x, v.t) },
        { name: 'twiceShear', value: (v, r) => r.C + Math.hypot((v.s - v.x) / 2, 2 * v.t) },
        { name: 'sumStresses', value: (v, r) => v.s + v.x },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.02 * r.a,
    },
    {
      ask: 'Determine the mobilized friction angle, which is the largest angle between the resultant stress on any plane and the normal to that plane.',
      pick: 'm', unit: '°', sig: 3,
      distractors: [
        { name: 'levelPlane', value: (v, r) => (Math.atan(v.t / v.s) * 180) / Math.PI },
        { name: 'uprightPlane', value: (v, r) => (Math.atan(v.t / v.x) * 180) / Math.PI },
        { name: 'tangent', value: (v, r) => (Math.atan(r.R / r.C) * 180) / Math.PI },
        { name: 'noShear', value: (v, r) => (Math.asin((v.s - v.x) / (v.s + v.x)) * 180) / Math.PI },
        { name: 'available', value: (v, r) => v.f },
        { name: 'difference', value: (v, r) => Math.abs(v.f - r.m) },
        { name: 'ofLargest', value: (v, r) => (Math.asin(r.R / r.a) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.m) >= 0.06 * r.m,
    },
    {
      ask: 'Determine the factor of safety against failure, as the ratio of the tangents of the two friction angles.',
      pick: 'k', unit: '', sig: 3,
      distractors: [
        { name: 'angles', value: (v, r) => v.f / r.m },
        { name: 'levelPlane', value: (v, r) => (Math.tan((v.f * Math.PI) / 180) * v.s) / v.t },
        { name: 'uprightPlane', value: (v, r) => (Math.tan((v.f * Math.PI) / 180) * v.x) / v.t },
        { name: 'sines', value: (v, r) => Math.sin((v.f * Math.PI) / 180) / Math.sin((r.m * Math.PI) / 180) },
        { name: 'tangentOfCircle', value: (v, r) => (Math.tan((v.f * Math.PI) / 180) * r.C) / r.R },
        { name: 'noShear', value: (v, r) => Math.tan((v.f * Math.PI) / 180) / Math.tan(Math.asin((v.s - v.x) / (v.s + v.x))) },
        { name: 'turned', value: (v, r) => 1 / r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k) >= 0.015 * r.k,
    },
  ],

  solution: (v, r) => [
    `Center of the circle: (${v.s} + ${v.x})/2 = ${g(r.C)} kPa. Radius: √{[(${v.s} − ${v.x})/2]² + ${v.t}²} = ${g(r.R)} kPa. σ<sub>1</sub>′ = ${g(r.C)} + ${g(r.R)} = ${say(r.a)} kPa. It is turned ${g(r.o)}° from the vertical.`,
    `The steepest line from the origin that touches the circle has sin φ<sub>m</sub> = ${g(r.R)}/${g(r.C)} = ${g(r.R / r.C)}, so φ<sub>m</sub> = ${say(r.m)}°. The sand fails when this angle reaches ${v.f}°.`,
    `tan ${v.f}°/tan ${g(r.m)}° = ${say(r.k)}. The safety on the horizontal plane alone, ${g((Math.tan((v.f * Math.PI) / 180) * v.s) / v.t)}, looks much better, but it is not the worst plane.`,
  ],

  refs: ['Soil strength: Mohr circle, mobilized friction angle'],

  // Hand-solved: 140, 60, 30 kPa, 36 degrees: 150; 30; 1.258.
  reference_instance: { vars: { s: 140, x: 60, t: 30, f: 36 }, answers: ['150', '30.0', '1.26'] },

  status: 'verified',
  bank_version: null,
};
