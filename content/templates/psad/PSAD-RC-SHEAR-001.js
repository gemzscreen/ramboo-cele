// PSAD-RC-SHEAR-001 — stirrup spacing for a reinforced concrete beam.
// Situation. Original scenario and wording (ROADMAP §3).
import { stirrupDesign } from '../../../js/models/stirrupDesign.js';
import { figStirrupBeam } from '../../../js/figures/details.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => stirrupDesign({ ...v, ds: 10 });

export default {
  id: 'PSAD-RC-SHEAR-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'RC beam shear: design strength of concrete, shear for stirrups, stirrup spacing',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 250, max: 400, step: 50, unit: 'mm' },
    d: { min: 400, max: 600, step: 25, unit: 'mm' },
    fc: { min: 21, max: 35, step: 7, unit: 'MPa' },
    fyt: { min: 275, max: 415, step: 140, unit: 'MPa' },
    Vu: { min: 120, max: 400, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'strength, not a maximum spacing rule, governs the spacing', test: (v) => { try { const r = model(v); return r.s <= 0.97 * Math.min(r.smax, r.sMinSteel) && r.s >= 80; } catch { return false; } } },
    { rule: 'stirrups carry at least a quarter of the shear', test: (v) => { const r = model(v); return r.Vs >= 0.25 * (v.Vu / 0.75) && r.Vs <= r.VsMax; } },
  ],

  stem: 'A simply supported concrete beam {b} mm wide with an effective depth of {d} mm must resist a factored shear of {Vu} kN at the critical section. The concrete is of normal weight with f′<sub>c</sub> = {fc} MPa. '
    + 'Vertical stirrups of 10 mm bars with two legs and f<sub>yt</sub> = {fyt} MPa are to be used. There is no axial load. Use φ = 0.75 and the simplified expression V<sub>c</sub> = 0.17√f′<sub>c</sub> b<sub>w</sub>d of NSCP 2015.',

  figure: figStirrupBeam,
  model,
  live: null,

  items: [
    {
      ask: 'Determine the design shear strength provided by the concrete.',
      pick: 'phiVc', unit: 'kN', sig: 3,
      distractors: [
        { name: 'forgotPhi', value: (v, r) => r.Vc },
        { name: 'halvedTheStrength', value: (v, r) => r.phiVc / 2 },
        { name: 'usedTwoWayCoefficient', value: (v, r) => (r.phiVc * 0.33) / 0.17 },
        { name: 'usedFlexurePhi', value: (v, r) => 0.9 * r.Vc },
        { name: 'usedOldPhi', value: (v, r) => 0.85 * r.Vc },
      ],
    },
    {
      ask: 'Determine the nominal shear strength the stirrups must provide.',
      pick: 'Vs', unit: 'kN', sig: 3,
      distractors: [
        { name: 'forgotToDivideByPhi', value: (v, r) => v.Vu - r.phiVc },
        { name: 'subtractedNominalFromFactored', value: (v, r) => Math.abs(v.Vu - r.Vc) },
        { name: 'subtractedReducedConcrete', value: (v, r) => v.Vu / 0.75 - r.phiVc },
        { name: 'gaveStirrupsAllTheShear', value: (v) => v.Vu / 0.75 },
        { name: 'halvedTheConcrete', value: (v, r) => v.Vu / 0.75 - r.Vc / 2 },
      ],
    },
    {
      ask: 'Determine the largest theoretical stirrup spacing that gives the strength needed at that section.',
      pick: 's', unit: 'mm', sig: 3,
      valid: (value, v, r) => value > r.s || value < 0.9 * r.s, // a spacing just under the key would look like rounding down
      distractors: [
        { name: 'countedOneLeg', value: (v, r) => r.s / 2 },
        { name: 'gaveMaximumSpacing', value: (v, r) => r.smax },
        { name: 'usedFactoredShearForStirrups', value: (v, r) => (r.Av * v.fyt * v.d) / (v.Vu * 1000) },
        { name: 'forgotToDivideByPhi', value: (v, r) => (r.s * r.Vs) / (v.Vu - r.phiVc) },
        { name: 'ignoredTheConcrete', value: (v, r) => (r.s * r.Vs * 0.75) / v.Vu },
      ],
    },
  ],

  solution: (v, r) => [
    `Concrete: V<sub>c</sub> = 0.17√${v.fc}(${v.b})(${v.d})/1000 = ${g(r.Vc)} kN, so φV<sub>c</sub> = 0.75(${g(r.Vc)}) = ${f(r.phiVc)} kN.`,
    `Stirrups: V<sub>s</sub> = V<sub>u</sub>/φ − V<sub>c</sub> = ${v.Vu}/0.75 − ${g(r.Vc)} = ${f(r.Vs)} kN.`,
    `Two legs of 10 mm bars: A<sub>v</sub> = 2(π/4)(10)² = ${g(r.Av)} mm².`,
    `Spacing: s = A<sub>v</sub>f<sub>yt</sub>d/V<sub>s</sub> = ${g(r.Av)}(${v.fyt})(${v.d})/[${g(r.Vs)}(1000)] = ${f(r.s)} mm.`,
    `Check: V<sub>s</sub> is ${r.Vs <= r.limit ? 'not more' : 'more'} than 0.33√f′<sub>c</sub> b<sub>w</sub>d = ${f(r.limit)} kN, so the largest spacing allowed is ${r.Vs <= r.limit ? 'd/2' : 'd/4'} = ${f(r.smax)} mm. Strength governs. On site the spacing is rounded down.`,
  ],

  refs: ['NSCP 2015 Section 422.5.5.1: Vc = 0.17λ√f′c bw d', 'NSCP 2015 Section 422.5.10.5.3: Vs = Av fyt d/s', 'NSCP 2015 Section 409.7.6.2.2: maximum stirrup spacing'],

  // Hand-solved: Vc = 0.17(5.29150)(135000) = 121.44 kN, phi 91.08; Vs = 240 - 121.44 = 118.56; s = 157.080(275)(450)/118560 = 163.96.
  reference_instance: { vars: { b: 300, d: 450, fc: 28, fyt: 275, Vu: 180 }, answers: ['91.1', '119', '164'] },

  status: 'verified',
  bank_version: null,
};
