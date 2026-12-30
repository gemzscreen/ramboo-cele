// PSAD-SOM-HALFRING-001 — lifting ring as a curved beam: neutral axis, largest tension inside, compression outside.
// Situation. Original scenario and wording (ROADMAP §3).
import { halfRing } from '../../../js/models/halfRing.js';
import { figHalfRing } from '../../../js/figures/hooksAndRails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-HALFRING-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.combined-stress',
  archetype: 'Lifting ring as a curved beam: neutral axis, largest tension inside, compression outside',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 4, max: 30, step: 1, unit: 'kN' },
    ri: { min: 40, max: 100, step: 5, unit: 'mm' },
    h: { min: 40, max: 90, step: 5, unit: 'mm' },
    b: { min: 20, max: 50, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'a strongly curved bar', test: (v) => v.h >= 0.8 * v.ri && v.h <= 1.3 * v.ri },
    { rule: 'the width is less than the depth', test: (v) => v.b <= 0.75 * v.h },
    { rule: 'the tension is 60 to 150 MPa', test: (v) => { let r; try { r = halfRing(v); } catch { return false; } return r.si >= 60 && r.si <= 150; } },
  ],

  stem: 'A steel lifting piece is half of a ring with a rectangular section. The section is {h} mm deep in the plane of the ring and {b} mm wide. The inner radius is {ri} mm. At its two ends, forces of {P} kN pull away from each other along the line through the center of the ring. Look at the section in the middle of the half ring, where the bar is farthest from this line. Treat it as a curved beam, whose neutral axis has the radius r<sub>n</sub> = h/ln(r<sub>o</sub>/r<sub>i</sub>).',

  figure: figHalfRing,
  model: halfRing,
  live: null,

  items: [
    {
      ask: 'How far is the neutral axis from the centroid of the section?',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'innerRadius', value: (v, r) => (v.h * v.h) / (12 * v.ri) },
        { name: 'outerRadius', value: (v, r) => (v.h * v.h) / (12 * r.ro) },
        { name: 'kern', value: (v, r) => v.h / 6 },
        { name: 'sixth', value: (v, r) => (v.h * v.h) / (6 * r.R) },
        { name: 'halfOnly', value: (v, r) => r.e / 2 },
        { name: 'fromMeanLog', value: (v, r) => Math.abs(r.R - v.h / (2 * Math.log(r.R / v.ri))) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.06 * r.e,
    },
    {
      ask: 'Determine the largest tensile stress, at the inner face.',
      pick: 'si', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'straightBeam', value: (v, r) => r.d + (6 * r.M) / (r.A * v.h) },
        { name: 'leftOutPull', value: (v, r) => r.si - r.d },
        { name: 'subtractedPull', value: (v, r) => r.si - 2 * r.d },
        { name: 'pullOnly', value: (v, r) => r.d },
        { name: 'innerArm', value: (v, r) => r.d + ((r.si - r.d) * v.ri) / r.R },
        { name: 'outerArm', value: (v, r) => r.d + ((r.si - r.d) * r.ro) / r.R },
        { name: 'meanRadius', value: (v, r) => r.d + (r.M * (r.rn - v.ri)) / (r.A * r.e * r.R) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.si) >= 0.03 * r.si,
    },
    {
      ask: 'Determine the compressive stress at the outer face.',
      pick: 'so', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutPull', value: (v, r) => r.so + r.d },
        { name: 'addedPull', value: (v, r) => r.so + 2 * r.d },
        { name: 'straightBeam', value: (v, r) => (6 * r.M) / (r.A * v.h) - r.d },
        { name: 'innerRadius', value: (v, r) => (r.M * (r.ro - r.rn)) / (r.A * r.e * v.ri) - r.d },
        { name: 'sameAsInside', value: (v, r) => r.si },
        { name: 'halfOnly', value: (v, r) => r.so / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.so) >= 0.03 * r.so,
    },
  ],

  solution: (v, r) => [
    `r<sub>o</sub> = ${v.ri} + ${v.h} = ${r.ro} mm. The centroid has the radius ${g(r.R)} mm and the neutral axis r<sub>n</sub> = ${v.h}/ln(${r.ro}/${v.ri}) = ${r.rn.toFixed(4)} mm. The distance is ${g(r.R)} − ${r.rn.toFixed(4)} = ${say(r.e)} mm toward the center. Keep enough digits here, because two nearly equal numbers are subtracted.`,
    `The section carries a pull of ${v.P} kN and a moment of ${v.P}(${g(r.R)}) = ${g(r.M / 1000)} kN·mm that opens the ring. σ = P/A + M(r<sub>n</sub> − r<sub>i</sub>)/(Aer<sub>i</sub>) = ${g(r.d)} + ${g(r.M / 1000)}(1000)(${g(r.rn - v.ri)})/[${r.A}(${g(r.e)})(${v.ri})] = ${say(r.si)} MPa.`,
    `At the outer face the moment presses: ${g(r.M / 1000)}(1000)(${g(r.ro - r.rn)})/[${r.A}(${g(r.e)})(${r.ro})] − ${g(r.d)} = ${say(r.so)} MPa. The formula for straight beams would give only ${g(r.d + (6 * r.M) / (r.A * v.h))} MPa inside, which is not safe.`,
  ],

  refs: ['Strength of materials: curved beams'],

  // Hand-solved: rn = 60/ln 2.2 = 76.098, e = 3.902; 12 kN x 80 mm = 960 N m; P/A = 6.667; stresses from M(r - rn)/(Aer).
  reference_instance: { vars: { P: 12, ri: 50, h: 60, b: 30 }, answers: ['3.90', '78.0', '35.5'] },

  status: 'verified',
  bank_version: null,
};
