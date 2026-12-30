// PSAD-RC-DEFLECT-001 — service deflection: cracking moment, effective moment of inertia, immediate deflection.
// Situation. Original scenario and wording (ROADMAP §3).
import { crackedDeflection } from '../../../js/models/crackedDeflection.js';
import { figServiceBeam } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-DEFLECT-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.serviceability',
  archetype: 'Service deflection: cracking moment, effective moment of inertia, immediate deflection',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 250, max: 400, step: 25, unit: 'mm' },
    h: { min: 400, max: 600, step: 25, unit: 'mm' },
    L: { min: 4.5, max: 8, step: 0.5, unit: 'm' },
    fc: { min: 21, max: 35, step: 7, unit: 'MPa' },
    Icr: { min: 700, max: 3000, step: 50, unit: '×10⁶ mm⁴' },
    Ma: { min: 50, max: 200, step: 5, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'the span is 10 to 16 times the depth', test: (v) => 1000 * v.L >= 10 * v.h && 1000 * v.L <= 16 * v.h },
    { rule: 'cracked moment of inertia from 0.3 to 0.5 of the gross one', test: (v) => { const q = v.Icr / ((v.b * v.h ** 3) / 12e6); return q >= 0.3 && q <= 0.5; } },
    { rule: 'the service moment is 1.4 to 2.6 times the cracking moment', test: (v) => { let r; try { r = crackedDeflection(v); } catch { return false; } return v.Ma >= 1.4 * r.Mcr && v.Ma <= 2.6 * r.Mcr; } },
  ],

  stem: 'A simply supported rectangular concrete beam is {b} mm wide and {h} mm deep, on a span of {L} m. Under a uniform service load the moment at midspan is {Ma} kN·m, including the weight of the beam. The concrete is of normal weight with f\'<sub>c</sub> = {fc} MPa. The moment of inertia of the cracked transformed section is {Icr} × 10⁶ mm⁴. Leave out the bars in the gross section. Use E<sub>c</sub> = 4700√f\'<sub>c</sub>, a modulus of rupture of 0.62√f\'<sub>c</sub> (MPa), and I<sub>e</sub> = (M<sub>cr</sub>/M<sub>a</sub>)³I<sub>g</sub> + [1 − (M<sub>cr</sub>/M<sub>a</sub>)³]I<sub>cr</sub>.',

  figure: figServiceBeam,
  model: crackedDeflection,
  live: null,

  items: [
    {
      ask: 'Determine the cracking moment.',
      pick: 'Mcr', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedWholeDepth', value: (v, r) => r.Mcr / 2 },
        { name: 'usedCrackedInertia', value: (v, r) => (2 * r.fr * v.Icr) / v.h },
        { name: 'usedCompressiveStrength', value: (v, r) => (2 * 0.45 * v.fc * r.Ig) / v.h },
        { name: 'usedOneThirdRoot', value: (v, r) => (r.Mcr * 0.33) / 0.62 },
        { name: 'usedRootOnly', value: (v, r) => r.Mcr / 0.62 },
      ],
    },
    {
      ask: 'Determine the effective moment of inertia.',
      pick: 'Ie', unit: '×10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'usedGross', value: (v, r) => r.Ig },
        { name: 'usedFirstPower', value: (v, r) => (r.Mcr / v.Ma) * r.Ig + (1 - r.Mcr / v.Ma) * v.Icr },
        { name: 'leftOutReduction', value: (v, r) => r.k * r.Ig + v.Icr },
        { name: 'tookAverage', value: (v, r) => (r.Ig + v.Icr) / 2 },
        { name: 'swappedInertias', value: (v, r) => r.k * v.Icr + (1 - r.k) * r.Ig },
        { name: 'gaveCracked', value: (v, r) => v.Icr },
      ],
    },
    {
      ask: 'Determine the immediate deflection at midspan.',
      pick: 'drop', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedGross', value: (v, r) => (r.drop * r.Ie) / r.Ig },
        { name: 'usedCracked', value: (v, r) => (r.drop * r.Ie) / v.Icr },
        { name: 'usedPointLoad', value: (v, r) => 0.8 * r.drop },
        { name: 'usedSteelModulus', value: (v, r) => (r.drop * r.Ec) / 200000 },
        { name: 'usedConstantMoment', value: (v, r) => 1.2 * r.drop },
      ],
    },
  ],

  solution: (v, r) => [
    `I<sub>g</sub> = ${v.b}(${v.h})³/12 = ${g(r.Ig)} × 10⁶ mm⁴, and f<sub>r</sub> = 0.62√${v.fc} = ${g(r.fr)} MPa.`,
    `M<sub>cr</sub> = f<sub>r</sub>I<sub>g</sub>/(h/2) = ${say(r.Mcr)} kN·m. The service moment is larger, so the beam is cracked.`,
    `(M<sub>cr</sub>/M<sub>a</sub>)³ = (${g(r.Mcr)}/${v.Ma})³ = ${g(r.k)}, so I<sub>e</sub> = ${g(r.k)}(${g(r.Ig)}) + ${g(1 - r.k)}(${v.Icr}) = ${say(r.Ie)} × 10⁶ mm⁴.`,
    `E<sub>c</sub> = 4700√${v.fc} = ${g(r.Ec)} MPa. A uniform load on a simple span gives M = wL²/8, so 5wL⁴/(384EI) = 5ML²/(48EI).`,
    `Δ = 5(${v.Ma} × 10⁶)(${g(1000 * v.L)})²/[48(${g(r.Ec)})(${g(r.Ie)} × 10⁶)] = ${say(r.drop)} mm.`,
  ],

  refs: ['NSCP 2015 Section 424.2.3 — immediate deflections', 'NSCP 2015 Section 419.2 — modulus of elasticity and modulus of rupture'],

  // Hand-solved: 3.28073(3125)/250 = 41.01; 0.094606(3125) + 0.905394(1400) = 1563.2; 5(90)(36)10¹²/[48(24870)(1563.2)10⁶] = 8.681.
  reference_instance: { vars: { b: 300, h: 500, L: 6, fc: 28, Icr: 1400, Ma: 90 }, answers: ['41.0', '1560', '8.68'] },

  status: 'verified',
  bank_version: null,
};
