// PSAD-RC-SLOPEDSTIRRUPS-001 — beam with stirrups that slope: strength of the concrete, design shear, spacing if they stood upright.
// Situation. Original scenario and wording (ROADMAP §3).
import { slopedStirrups } from '../../../js/models/slopedStirrups.js';
import { figSlopedStirrups } from '../../../js/figures/slabsAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-SLOPEDSTIRRUPS-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Beam with stirrups that slope: strength of the concrete, design shear, spacing if they stood upright',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 400, step: 25, unit: 'mm' },
    d: { min: 420, max: 640, step: 10, unit: 'mm' },
    A: { min: 157, max: 226, step: 69, unit: 'mm²' },
    s: { min: 150, max: 300, step: 10, unit: 'mm' },
    a: { min: 45, max: 70, step: 5, unit: '°' },
  },
  constraints: [
    { rule: 'spacing not above half the depth', test: (v) => v.s <= 0.5 * v.d },
    { rule: 'both parts count, and the stirrups are not at their limit', test: (v) => { let r; try { r = slopedStirrups(v); } catch { return false; } return r.Vs >= 0.4 * r.Vc && r.Vs <= 0.33 * Math.sqrt(28) * v.b * v.d / 1000; } },
  ],

  stem: 'A concrete beam is {b} mm wide with an effective depth of {d} mm. The tops of its stirrups lean toward the nearer support, at {a}° to the axis of the beam, so that they cross the shear cracks. They are {s} mm apart, measured along the beam. The legs of one stirrup have a total area of {A} mm². f′<sub>c</sub> = 28 MPa, f<sub>yt</sub> = 275 MPa, φ = 0.75. The axial force is zero. Use V<sub>c</sub> = 0.17√f′<sub>c</sub> b<sub>w</sub>d.',

  figure: figSlopedStirrups,
  model: slopedStirrups,
  live: null,

  items: [
    {
      ask: 'Determine the design shear strength of the concrete alone, φVc.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.Vc },
        { name: 'punching', value: (v, r) => (r.C * 0.33) / 0.17 },
        { name: 'bendingPhi', value: (v, r) => 0.9 * r.Vc },
        { name: 'halfConcrete', value: (v, r) => r.C / 2 },
        { name: 'noRoot', value: (v, r) => (0.75 * 0.17 * 28 * v.b * v.d) / 5000 },
        { name: 'fullStrength', value: (v, r) => (0.75 * 0.25 * Math.sqrt(28) * v.b * v.d) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
    {
      ask: 'Determine the design shear strength of the beam.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'upright', value: (v, r) => 0.75 * (r.Vc + r.Vs / r.f) },
        { name: 'sineOnly', value: (v, r) => 0.75 * (r.Vc + (r.Vs / r.f) * Math.sin((v.a * Math.PI) / 180)) },
        { name: 'noPhi', value: (v, r) => r.Vc + r.Vs },
        { name: 'stirrupsOnly', value: (v, r) => 0.75 * r.Vs },
        { name: 'phiOnConcrete', value: (v, r) => r.C + r.Vs },
        { name: 'oneLeg', value: (v, r) => 0.75 * (r.Vc + r.Vs / 2) },
        { name: 'phiOnSteel', value: (v, r) => r.Vc + 0.75 * r.Vs },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.025 * r.V,
    },
    {
      ask: 'Upright stirrups of the same bars shall give the same strength. Which spacing do they need?',
      pick: 'u', unit: 'mm', sig: 3,
      distractors: [
        { name: 'sameSpacing', value: (v, r) => v.s },
        { name: 'timesFactor', value: (v, r) => v.s * r.f },
        { name: 'bySine', value: (v, r) => v.s * Math.sin((v.a * Math.PI) / 180) },
        { name: 'byCosine', value: (v, r) => v.s * Math.cos((v.a * Math.PI) / 180) },
        { name: 'halfDepth', value: (v, r) => v.d / 2 },
        { name: 'halfSpacing', value: (v, r) => v.s / 2 },
        { name: 'dividedBySine', value: (v, r) => v.s / Math.sin((v.a * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.u) >= 0.025 * r.u,
    },
  ],

  solution: (v, r) => [
    `V<sub>c</sub> = 0.17√28(${v.b})(${v.d})/1000 = ${g(r.Vc)} kN. φV<sub>c</sub> = 0.75(${g(r.Vc)}) = ${say(r.C)} kN.`,
    `A crack at 45° crosses more of the leaning stirrups, and each pulls along its own direction. V<sub>s</sub> = A<sub>v</sub>f<sub>yt</sub>(sin α + cos α)d/s = ${v.A}(275)(${g(r.f)})(${v.d})/(1000 × ${v.s}) = ${g(r.Vs)} kN. φV<sub>n</sub> = 0.75(${g(r.Vc)} + ${g(r.Vs)}) = ${say(r.V)} kN.`,
    `Upright stirrups have sin 90° + cos 90° = 1, so s = ${v.s}/${g(r.f)} = ${say(r.u)} mm. Leaning stirrups work in one direction of shear only. If the shear can change its direction, as in an earthquake, they lie nearly along the cracks and cannot be relied on, so upright stirrups are used there.`,
  ],

  refs: ['NSCP 2015 Section 422.5: one-way shear strength, inclined stirrups'],

  // Hand-solved: 300 x 500, 157, 200, 45 degrees: 101.20; 215.68; 141.42.
  reference_instance: { vars: { b: 300, d: 500, A: 157, s: 200, a: 45 }, answers: ['101', '216', '141'] },

  status: 'verified',
  bank_version: null,
};
