// PSAD-SOM-OPENLINK-001 — pull bar that is bent around a pipe: largest tension, compression on the other side, largest pull.
// Situation. Original scenario and wording (ROADMAP §3).
import { openLink } from '../../../js/models/openLink.js';
import { figOpenLink } from '../../../js/figures/trussesAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-OPENLINK-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.combined-stress',
  archetype: 'Pull bar that is bent around a pipe: largest tension, compression on the other side, largest pull',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 60, max: 140, step: 10, unit: 'mm' },
    t: { min: 12, max: 25, step: 1, unit: 'mm' },
    e: { min: 30, max: 120, step: 5, unit: 'mm' },
    P: { min: 8, max: 50, step: 1, unit: 'kN' },
    fa: { min: 145, max: 165, step: 5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the bar bends clearly', test: (v) => v.e >= 0.4 * v.b && v.e <= 1.2 * v.b },
    { rule: 'the stress is 45 to 95% of the allowable', test: (v) => { let r; try { r = openLink(v); } catch { return false; } return r.f1 >= 0.45 * v.fa && r.f1 <= 0.95 * v.fa; } },
  ],

  stem: 'A flat steel bar {b} mm deep and {t} mm thick carries a pull of {P} kN. To pass a pipe, its middle part is set off to one side, so that its center line is {e} mm from the line of the pull, measured in the plane of the {b} mm depth. The middle part is straight and parallel to the pull. The allowable stress is {fa} MPa.',

  figure: figOpenLink,
  model: openLink,
  live: null,

  items: [
    {
      ask: 'Determine the largest tensile stress in the middle part.',
      pick: 'f1', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'pullOnly', value: (v, r) => r.f0 },
        { name: 'bendingOnly', value: (v, r) => r.fb },
        { name: 'subtracted', value: (v, r) => r.f2 },
        { name: 'thicknessAsDepth', value: (v, r) => r.f0 + (6000 * v.P * v.e) / (v.b * v.t * v.t) },
        { name: 'halfBending', value: (v, r) => r.f0 + r.fb / 2 },
        { name: 'usedTwelve', value: (v, r) => r.f0 + 2 * r.fb },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f1) >= 0.03 * r.f1,
    },
    {
      ask: 'Determine the largest compressive stress in the middle part.',
      pick: 'f2', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'added', value: (v, r) => r.f1 },
        { name: 'bendingOnly', value: (v, r) => r.fb },
        { name: 'halfBending', value: (v, r) => Math.abs(r.fb / 2 - r.f0) },
        { name: 'pullOnly', value: (v, r) => r.f0 },
        { name: 'usedTwelve', value: (v, r) => 2 * r.fb - r.f0 },
        { name: 'pullTwice', value: (v, r) => Math.abs(r.fb - 2 * r.f0) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f2) >= 0.03 * r.f2,
    },
    {
      ask: 'What is the largest pull that the bar may carry?',
      pick: 'Pa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'straightBar', value: (v, r) => (v.fa * v.b * v.t) / 1000 },
        { name: 'byCompression', value: (v, r) => (v.P * v.fa) / r.f2 },
        { name: 'byBending', value: (v, r) => (v.P * v.fa) / r.fb },
        { name: 'halfBending', value: (v, r) => (v.P * v.fa) / (r.f0 + r.fb / 2) },
        { name: 'turnedAround', value: (v, r) => (v.P * r.f1) / v.fa },
        { name: 'usedTwelve', value: (v, r) => (v.P * v.fa) / (r.f0 + 2 * r.fb) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pa) >= 0.03 * r.Pa,
    },
  ],

  solution: (v, r) => [
    `Pull alone: ${g(1000 * v.P)}/[${v.b}(${v.t})] = ${g(r.f0)} MPa. The offset gives a moment of ${v.P}(${v.e}) = ${g(v.P * v.e)} N·m, and bending gives 6M/(tb²) = ${g(r.fb)} MPa. On the side toward the line of the pull both are tension: ${say(r.f1)} MPa.`,
    `On the other side: ${g(r.fb)} − ${g(r.f0)} = ${say(r.f2)} MPa in compression, although the bar is pulled.`,
    `Stress grows with the pull: ${v.P}(${v.fa})/${g(r.f1)} = ${say(r.Pa)} kN. The same bar without the offset would carry ${g((v.fa * v.b * v.t) / 1000)} kN.`,
  ],

  refs: ['Strength of materials: axial force and bending together'],

  // Hand-solved: 80; 40; 75.
  reference_instance: { vars: { b: 100, t: 20, e: 50, P: 40, fa: 150 }, answers: ['80.0', '40.0', '75.0'] },

  status: 'verified',
  bank_version: null,
};
