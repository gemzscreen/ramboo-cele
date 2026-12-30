// PSAD-SOM-CURVEDBAR-001 — strongly curved bar pulled open: neutral axis, stress at the inside and at the outside.
// Situation. Original scenario and wording (ROADMAP §3).
import { curvedBar } from '../../../js/models/curvedBar.js';
import { figCurvedBar } from '../../../js/figures/hooksAndLacing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-CURVEDBAR-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.combined-stress',
  archetype: 'Strongly curved bar pulled open: neutral axis, stress at the inside and at the outside',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 30, max: 60, step: 5, unit: 'mm' },
    h: { min: 50, max: 100, step: 5, unit: 'mm' },
    ri: { min: 40, max: 100, step: 5, unit: 'mm' },
    P: { min: 5, max: 40, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'a strong curve', test: (v) => v.h >= 0.6 * v.ri && v.h <= 1.5 * v.ri && v.h >= v.b },
    { rule: 'the stresses are common for steel', test: (v) => { let r; try { r = curvedBar(v); } catch { return false; } return r.si >= 50 && r.si <= 190; } },
  ],

  stem: 'A steel hook has the shape of a half ring. Its section is a rectangle {b} mm wide and {h} mm deep in the radial direction, and its inside radius is {ri} mm. The load of {P} kN acts along the line through the center of curvature and pulls the ring open. Consider the section farthest from the line of the load. In a bar with such a strong curve, the bending stress at a radius r is σ = M(r<sub>n</sub> − r)/(Aer), where r<sub>n</sub> = A/∫(dA/r) and e is the distance from the centroid to the neutral axis.',

  figure: figCurvedBar,
  model: curvedBar,
  live: null,

  items: [
    {
      ask: 'Determine r<sub>n</sub>, the radius of the neutral axis of bending.',
      pick: 'rn', unit: 'mm', sig: 3,
      distractors: [
        { name: 'centroid', value: (v, r) => r.R },
        { name: 'thirdOfDepth', value: (v, r) => v.ri + v.h / 3 },
        { name: 'twoThirds', value: (v, r) => v.ri + (2 * v.h) / 3 },
        { name: 'harmonicMean', value: (v, r) => (2 * v.ri * r.ro) / (v.ri + r.ro) },
        { name: 'quarter', value: (v, r) => v.ri + v.h / 4 },
        { name: 'wrongSide', value: (v, r) => r.R + r.e },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.rn) >= 0.02 * r.rn,
    },
    {
      ask: 'Determine the tensile stress at the inside of the bar, with the direct stress.',
      pick: 'si', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'straightBar', value: (v, r) => (1000 * v.P) / r.A + (6 * r.M) / (v.b * v.h * v.h) },
        { name: 'noDirect', value: (v, r) => r.si - (1000 * v.P) / r.A },
        { name: 'subtracted', value: (v, r) => r.si - (2000 * v.P) / r.A },
        { name: 'radiusOfCentroid', value: (v, r) => (1000 * v.P) / r.A + (r.M * (r.rn - v.ri)) / (r.A * r.e * r.R) },
        { name: 'armFromInside', value: (v, r) => (1000 * v.P) / r.A + ((r.si - (1000 * v.P) / r.A) * v.ri) / r.R },
        { name: 'armToOutside', value: (v, r) => (1000 * v.P) / r.A + ((r.si - (1000 * v.P) / r.A) * r.ro) / r.R },
        { name: 'halfDepth', value: (v, r) => (1000 * v.P) / r.A + (r.M * (v.h / 2)) / (r.A * r.e * v.ri) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.si) >= 0.03 * r.si,
    },
    {
      ask: 'Determine the compressive stress at the outside of the bar, with the direct stress.',
      pick: 'so', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'straightBar', value: (v, r) => (6 * r.M) / (v.b * v.h * v.h) - (1000 * v.P) / r.A },
        { name: 'noDirect', value: (v, r) => r.so + (1000 * v.P) / r.A },
        { name: 'addedDirect', value: (v, r) => r.so + (2000 * v.P) / r.A },
        { name: 'sameAsInside', value: (v, r) => r.si },
        { name: 'radiusOfCentroid', value: (v, r) => (r.M * (r.ro - r.rn)) / (r.A * r.e * r.R) - (1000 * v.P) / r.A },
        { name: 'armFromInside', value: (v, r) => ((r.so + (1000 * v.P) / r.A) * v.ri) / r.R - (1000 * v.P) / r.A },
        { name: 'halfDepth', value: (v, r) => (r.M * (v.h / 2)) / (r.A * r.e * r.ro) - (1000 * v.P) / r.A },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.so) >= 0.03 * r.so,
    },
  ],

  solution: (v, r) => [
    `For a rectangle, ∫(dA/r) = b ln(r<sub>o</sub>/r<sub>i</sub>), so r<sub>n</sub> = h/ln(r<sub>o</sub>/r<sub>i</sub>) = ${v.h}/ln(${r.ro}/${v.ri}) = ${say(r.rn)} mm. The centroid is at R = ${v.ri} + ${v.h}/2 = ${r.R} mm, so e = ${r.R} − ${r.rn.toFixed(3)} = ${r.e.toFixed(3)} mm. Keep enough digits, because e is a small difference.`,
    `A = ${r.A} mm² and P/A = ${g((1000 * v.P) / r.A)} MPa. The moment about the centroid is M = PR = ${v.P}(${r.R}) = ${g(v.P * r.R)} kN·mm. At r = ${v.ri} mm: σ = ${g((1000 * v.P) / r.A)} + ${g(r.M)}(${r.rn.toFixed(3)} − ${v.ri})/[${r.A}(${r.e.toFixed(3)})(${v.ri})] = ${say(r.si)} MPa.`,
    `At r = ${r.ro} mm the bending stress is ${g(r.M)}(${r.ro} − ${r.rn.toFixed(3)})/[${r.A}(${r.e.toFixed(3)})(${r.ro})] = ${g(r.so + (1000 * v.P) / r.A)} MPa in compression. The direct tension takes away ${g((1000 * v.P) / r.A)} MPa, so ${say(r.so)} MPa is left. The stress is much higher at the inside than at the outside, so a crack in a hook usually starts there.`,
  ],

  refs: ['Strength of materials: bending of curved bars'],

  // Hand-solved: 40 by 60, radius 50 to 110: 60/ln 2.2 = 76.0977; e = 3.9023; 12 kN: 5 MPa, M = 960 000 N mm; 5 + 960 000(26.0977)/(2400 x 3.9023 x 50); 960 000(33.9023)/(2400 x 3.9023 x 110) - 5.
  reference_instance: { vars: { b: 40, h: 60, ri: 50, P: 12 }, answers: ['76.1', '58.5', '26.6'] },

  status: 'verified',
  bank_version: null,
};
