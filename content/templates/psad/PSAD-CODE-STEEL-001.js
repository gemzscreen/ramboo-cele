// PSAD-CODE-STEEL-001 — limits on beam steel in NSCP 2015: least area, largest area, largest area for φ = 0.90.
// Situation. Original scenario and wording (ROADMAP §3).
import { steelLimits } from '../../../js/models/steelLimits.js';
import { figSteelLimits } from '../../../js/figures/testsAndLimits.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-STEEL-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.concrete-steel-provisions',
  archetype: 'Limits on beam steel in NSCP 2015: least area, largest area, largest area for φ = 0.90',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 450, step: 25, unit: 'mm' },
    d: { min: 400, max: 700, step: 20, unit: 'mm' },
    fc: { min: 21, max: 42, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the beam is deeper than it is wide', test: (v) => v.d >= 1.3 * v.b },
  ],

  stem: 'A rectangular reinforced concrete beam is {b} mm wide, with an effective depth of {d} mm. It has tension steel only, with f<sub>y</sub> = 420 MPa. The concrete strength is {fc} MPa. The axial load is negligible, and the outermost bars are at the effective depth. Apply the limits of NSCP 2015 for nonprestressed beams, with a concrete strain of 0.003 at nominal strength.',

  figure: figSteelLimits,
  model: steelLimits,
  live: null,

  items: [
    {
      ask: 'Determine the least area of tension steel for the section, without the exception for steel one-third above the requirement.',
      pick: 'least', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedSmallerLimit', value: (v, r) => Math.min(r.r1, r.r2) * v.b * v.d },
        { name: 'usedSlabSteel', value: (v, r) => 0.0018 * v.b * v.d },
        { name: 'leftOutFour', value: (v, r) => 4 * r.r1 * v.b * v.d },
        { name: 'usedOnePercent', value: (v, r) => 0.01 * v.b * v.d },
        { name: 'usedTwoTenthsPercent', value: (v, r) => 0.002 * v.b * v.d },
      ],
    },
    {
      ask: 'Determine the largest area of tension steel that the code allows.',
      pick: 'most', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedBalancedSteel', value: (v, r) => r.balanced },
        { name: 'usedSeventyFivePercent', value: (v, r) => 0.75 * r.balanced },
        { name: 'usedTensionLimit', value: (v, r) => r.tension },
        { name: 'leftOutBeta', value: (v, r) => r.most / r.beta1 },
        { name: 'leftOutEightyFivePercent', value: (v, r) => r.most / 0.85 },
      ],
    },
    {
      ask: 'Determine the largest area of tension steel for which φ is still 0.90 in flexure.',
      pick: 'tension', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedBeamLimit', value: (v, r) => r.most },
        { name: 'usedBalancedSteel', value: (v, r) => r.balanced },
        { name: 'leftOutBeta', value: (v, r) => r.tension / r.beta1 },
        { name: 'usedHalfBalanced', value: (v, r) => 0.5 * r.balanced },
        { name: 'usedStrainOfSteelAtYield', value: (v, r) => (r.tension * 0.008) / 0.006 },
      ],
    },
  ],

  solution: (v, r) => [
    `Least area: the larger of √f′<sub>c</sub>/(4f<sub>y</sub>) = ${g(r.r1)} and 1.4/f<sub>y</sub> = ${g(r.r2)}. A<sub>s</sub> = ${g(Math.max(r.r1, r.r2))}(${v.b})(${v.d}) = ${say(r.least)} mm².`,
    `Largest area: the net tensile strain must be at least 0.004, so c = d(0.003/0.007) = ${g((v.d * 3) / 7)} mm. For ${v.fc} MPa, β₁ = ${g(r.beta1)}, so a = ${g((r.beta1 * v.d * 3) / 7)} mm.`,
    `C = T: A<sub>s</sub> = 0.85(${v.fc})(${v.b})(${g((r.beta1 * v.d * 3) / 7)})/420 = ${say(r.most)} mm².`,
    `For φ = 0.90 the strain must be at least 0.005, so c = 3d/8 = ${g((v.d * 3) / 8)} mm and a = ${g((r.beta1 * v.d * 3) / 8)} mm. A<sub>s</sub> = 0.85(${v.fc})(${v.b})(${g((r.beta1 * v.d * 3) / 8)})/420 = ${say(r.tension)} mm².`,
  ],

  refs: ['NSCP 2015 Section 409.6.1.2 — least flexural steel in beams', 'NSCP 2015 Section 422.2.2.4.3 — values of β₁', 'NSCP 2015 Section 409.3.3.1 — net tensile strain of at least 0.004', 'NSCP 2015 Section 421.2.2 — φ for tension-controlled sections'],

  // Hand-solved: 1.4/420 × 150,000 = 500; 0.85(28)(0.85)(300)(500)(3/7)/420 = 3096; × (3/8)/(3/7) = 2709.
  reference_instance: { vars: { b: 300, d: 500, fc: 28 }, answers: ['500', '3100', '2710'] },

  status: 'verified',
  bank_version: null,
};
