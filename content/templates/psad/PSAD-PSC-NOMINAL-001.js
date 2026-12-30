// PSAD-PSC-NOMINAL-001 — bonded prestressed beam at strength: tendon stress, depth of the stress block, design moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { prestressNominal } from '../../../js/models/prestressNominal.js';
import { figPrestressSection } from '../../../js/figures/designSections.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-PSC-NOMINAL-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.flexural-strength',
  archetype: 'Bonded prestressed beam at strength: tendon stress, depth of the stress block, design moment',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 400, step: 50, unit: 'mm' },
    dp: { min: 400, max: 650, step: 25, unit: 'mm' },
    Aps: { min: 400, max: 900, step: 50, unit: 'mm²' },
    fc: { min: 35, max: 42, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'tension-controlled, with strain well above 0.005', test: (v) => prestressNominal(v).eps >= 0.0055 },
    { rule: 'steel ratio at least 0.002', test: (v) => v.Aps / (v.b * v.dp) >= 0.002 },
  ],

  stem: 'A rectangular prestressed beam is {b} mm wide. Its bonded low-relaxation strands have an area of {Aps} mm², a tensile strength of 1860 MPa and a yield strength of 0.90 of that, and lie {dp} mm below the top fiber. The concrete strength is {fc} MPa. There is no other flexural steel, and the effective prestress is more than half of the tensile strength. Use γ<sub>p</sub> = 0.28 and the approximate equation of NSCP 2015 for the tendon stress at nominal strength. The section is tension-controlled.',

  figure: figPrestressSection,
  model: prestressNominal,
  live: null,

  items: [
    {
      ask: 'Determine the stress in the tendons at nominal flexural strength.',
      pick: 'fps', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutBeta', value: (v, r) => 1860 * (1 - (0.28 * r.rho * 1860) / v.fc) },
        { name: 'usedTensileStrength', value: (v, r) => 1860 },
        { name: 'usedYieldStrength', value: (v, r) => 0.9 * 1860 },
        { name: 'usedSmallestBeta', value: (v, r) => 1860 * (1 - ((0.28 / 0.65) * r.rho * 1860) / v.fc) },
        { name: 'leftOutGammaOverBeta', value: (v, r) => 1860 * (1 - (r.rho * 1860) / v.fc) },
        { name: 'usedFortyForGammaP', value: (v, r) => 1860 * (1 - ((0.4 / r.beta1) * r.rho * 1860) / v.fc) },
      ],
    },
    {
      ask: 'Determine the depth of the equivalent stress block.',
      pick: 'a', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedTensileStrength', value: (v, r) => (v.Aps * 1860) / (0.85 * v.fc * v.b) },
        { name: 'gaveNeutralAxisDepth', value: (v, r) => r.c },
        { name: 'leftOutEightyFivePercent', value: (v, r) => 0.85 * r.a },
        { name: 'usedYieldStrength', value: (v, r) => (v.Aps * 0.9 * 1860) / (0.85 * v.fc * v.b) },
        { name: 'multipliedByBeta', value: (v, r) => r.beta1 * r.a },
      ],
    },
    {
      ask: 'Determine the design flexural strength of the section.',
      pick: 'phiMn', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutStrengthFactor', value: (v, r) => r.Mn },
        { name: 'usedWholeBlockDepth', value: (v, r) => (0.9 * v.Aps * r.fps * (v.dp - r.a)) / 1e6 },
        { name: 'usedFullDepthAsArm', value: (v, r) => (0.9 * v.Aps * r.fps * v.dp) / 1e6 },
        { name: 'usedCompressionFactor', value: (v, r) => 0.65 * r.Mn },
        { name: 'usedTensileStrength', value: (v, r) => (0.9 * v.Aps * 1860 * (v.dp - (v.Aps * 1860) / (1.7 * v.fc * v.b))) / 1e6 },
      ],
    },
  ],

  solution: (v, r) => [
    `Steel ratio: ρ<sub>p</sub> = ${v.Aps}/(${v.b} × ${v.dp}) = ${g(r.rho)}. For ${v.fc} MPa, β₁ = ${g(r.beta1)}.`,
    `Tendon stress: f<sub>ps</sub> = f<sub>pu</sub>[1 − (γ<sub>p</sub>/β₁)(ρ<sub>p</sub>f<sub>pu</sub>/f′<sub>c</sub>)] = 1860[1 − (0.28/${g(r.beta1)})(${g(r.rho)} × 1860/${v.fc})] = ${f(r.fps)} MPa.`,
    `Stress block: a = ${v.Aps}(${g(r.fps)})/[0.85(${v.fc})(${v.b})] = ${f(r.a)} mm. Then c = a/β₁ = ${g(r.c)} mm, and the strain of the concrete at the level of the tendons is ${r.eps.toFixed(4)}, above 0.005, so φ = 0.90.`,
    `Design strength: 0.90(${v.Aps})(${g(r.fps)})(${v.dp} − ${g(r.a)}/2)/10⁶ = ${f(r.phiMn)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 420.3.2.3.1 — stress in bonded tendons at nominal strength', 'NSCP 2015 Section 422.2.2.4 — equivalent stress block', 'NSCP 2015 Section 421.2.2 — strength reduction factor'],

  // Hand-solved: ρp = 0.004; fps = 1860(1 - 0.35 × 0.21257) = 1721.6; a = 115.74; φMn = 0.9(1032.97)(442.13)/1000 = 411.0.
  reference_instance: { vars: { b: 300, dp: 500, Aps: 600, fc: 35 }, answers: ['1720', '116', '411'] },

  status: 'verified',
  bank_version: null,
};
