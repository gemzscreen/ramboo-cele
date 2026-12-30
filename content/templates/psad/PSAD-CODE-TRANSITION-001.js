// PSAD-CODE-TRANSITION-001 — beam in the transition zone: tensile strain, strength reduction factor, design moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { transitionPhi } from '../../../js/models/transitionPhi.js';
import { figBetweenLimits } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-TRANSITION-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.concrete-steel-provisions',
  archetype: 'Beam in the transition zone: tensile strain, strength reduction factor, design moment',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 250, max: 400, step: 25, unit: 'mm' },
    d: { min: 400, max: 650, step: 10, unit: 'mm' },
    As: { min: 1500, max: 4500, step: 50, unit: 'mm²' },
    fc: { min: 21, max: 28, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the strain is between 0.0041 and 0.0048', test: (v) => { let r; try { r = transitionPhi(v); } catch { return false; } return r.et >= 4.1 && r.et <= 4.8; } },
    { rule: 'the beam is deeper than wide', test: (v) => v.d >= 1.4 * v.b },
  ],

  stem: 'A rectangular concrete beam with tension steel only is {b} mm wide, with an effective depth of {d} mm. It has {As} mm² of steel with f<sub>y</sub> = 420 MPa, and stirrups as transverse steel. Take the net tensile strain at the effective depth. The concrete strength is {fc} MPa, so β₁ = 0.85. Use a concrete strain of 0.003 at nominal strength and 0.002 as the yield strain of the steel, as NSCP 2015 allows.',

  figure: figBetweenLimits,
  model: transitionPhi,
  live: null,

  items: [
    {
      ask: 'Determine the net tensile strain in the steel at nominal strength.',
      pick: 'et', unit: '× 10⁻³', sig: 3,
      distractors: [
        { name: 'usedStressBlockDepth', value: (v, r) => (3 * (v.d - r.a)) / r.a },
        { name: 'usedDepthRatio', value: (v, r) => (3 * v.d) / r.c },
        { name: 'usedYieldStrain', value: (v, r) => 2.1 },
        { name: 'addedConcreteStrain', value: (v, r) => r.et + 3 },
        { name: 'usedBetaTwice', value: (v, r) => (3 * (v.d - r.c / 0.85)) / (r.c / 0.85) },
        { name: 'usedInvertedTriangles', value: (v, r) => (3 * v.d) / (v.d - r.c) },
      ],
    },
    {
      ask: 'Determine the strength reduction factor for bending.',
      pick: 'phi', unit: '', sig: 3,
      distractors: [
        { name: 'usedTensionControl', value: (v, r) => 0.9 },
        { name: 'usedCompressionControl', value: (v, r) => 0.65 },
        { name: 'usedSpiralFactors', value: (v, r) => 0.75 + (0.15 * (r.et - 2)) / 3 },
        { name: 'usedSpiralLimit', value: (v, r) => 0.75 },
        { name: 'tookStraightShare', value: (v, r) => (0.9 * r.et) / 5 },
        { name: 'startedAtZeroStrain', value: (v, r) => 0.65 + (0.25 * r.et) / 5 },
        { name: 'tookMeanFactor', value: (v, r) => 0.775 },
      ],
      valid: (x) => x <= 0.9,
    },
    {
      ask: 'Determine the design moment strength.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedTensionControl', value: (v, r) => 0.9 * r.Mn },
        { name: 'gaveNominal', value: (v, r) => r.Mn },
        { name: 'usedCompressionControl', value: (v, r) => 0.65 * r.Mn },
        { name: 'leftOutHalfBlock', value: (v, r) => (r.phi * v.As * 420 * v.d) / 1e6 },
        { name: 'usedNeutralAxis', value: (v, r) => (r.phi * v.As * 420 * (v.d - r.c / 2)) / 1e6 },
        { name: 'usedWholeBlock', value: (v, r) => (r.phi * v.As * 420 * (v.d - r.a)) / 1e6 },
      ],
    },
  ],

  solution: (v, r) => [
    `Stress block: a = ${v.As}(420)/[0.85(${v.fc})(${v.b})] = ${g(r.a)} mm. Neutral axis: c = ${g(r.a)}/0.85 = ${g(r.c)} mm.`,
    `Strain in the steel: 0.003(${v.d} − ${g(r.c)})/${g(r.c)} = ${say(r.et)} × 10⁻³. It is above the least value of 0.004 for a beam and below 0.005, so the section is in the transition zone.`,
    `φ = 0.65 + 0.25(${g(r.et)} − 2)/(5 − 2) = ${say(r.phi)}.`,
    `M<sub>n</sub> = ${v.As}(420)(${v.d} − ${g(r.a)}/2)/10⁶ = ${g(r.Mn)} kN·m. φM<sub>n</sub> = ${say(r.Mu)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 421.2.2: strength reduction factors by net tensile strain', 'NSCP 2015 Section 409.3.3.1: least strain in beams'],

  // Hand-solved: a = 172.5, c = 203.0; 0.003(297.0/203.0) = 4.39; 0.849; 382.3(0.849) = 325.
  reference_instance: { vars: { b: 300, d: 500, As: 2200, fc: 21 }, answers: ['4.39', '0.849', '325'] },

  status: 'verified',
  bank_version: null,
};
