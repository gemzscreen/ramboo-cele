// PSAD-RC-SLENDER-001 — slender column in a braced frame: slenderness ratio, critical load, magnified moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { slenderColumn } from '../../../js/models/slenderColumn.js';
import { figSlenderColumn } from '../../../js/figures/frameAndLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-SLENDER-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.slender-columns',
  archetype: 'Slender column in a braced frame: slenderness ratio, critical load, magnified moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 300, max: 450, step: 50, unit: 'mm' },
    lu: { min: 4, max: 6.5, step: 0.5, unit: 'm' },
    M1: { min: 30, max: 120, step: 10, unit: 'kN·m' },
    M2: { min: 60, max: 180, step: 10, unit: 'kN·m' },
    Pu: { min: 500, max: 1600, step: 100, unit: 'kN' },
  },
  constraints: [
    { rule: 'M1 between 0.3 and 0.9 of M2', test: (v) => v.M1 >= 0.3 * v.M2 && v.M1 <= 0.9 * v.M2 },
    { rule: 'the column is stable, slender, and its moment grows by 8% to 40%', test: (v) => { const lim = 0.75 * ((Math.PI ** 2 * 0.25 * 4700 * Math.sqrt(28) * v.h ** 4) / 12 / (1000 * v.lu) ** 2 / 1000); if (v.Pu > 0.7 * lim) return false; const r = slenderColumn(v); return r.ratio > r.limit + 3 && r.delta >= 1.08 && r.delta <= 1.4; } },
    { rule: 'the larger moment is above the minimum of the code', test: (v) => v.M2 >= (v.Pu * (15 + 0.03 * v.h)) / 1000 },
  ],

  stem: 'A square tied column {h} mm on a side is part of a frame braced against sidesway. Its unsupported length is {lu} m; take k = 1.0. The factored axial load is {Pu} kN. The factored end moments are {M1} kN·m and {M2} kN·m, and they bend the column in single curvature. The concrete strength is 28 MPa. Of the factored axial load, 60% is sustained, so β<sub>dns</sub> = 0.6. Use the radius of gyration that the code allows for a rectangular section, E<sub>c</sub> = 4700√f′<sub>c</sub> and EI = 0.4E<sub>c</sub>I<sub>g</sub>/(1 + β<sub>dns</sub>).',

  figure: figSlenderColumn,
  model: slenderColumn,
  live: null,

  items: [
    {
      ask: 'Determine the slenderness ratio of the column.',
      pick: 'ratio', unit: '', sig: 3,
      distractors: [
        { name: 'usedSideInsteadOfRadius', value: (v, r) => (1000 * v.lu) / v.h },
        { name: 'usedCircularRadius', value: (v, r) => (1000 * v.lu) / (0.25 * v.h) },
        { name: 'usedFixedEnds', value: (v, r) => r.ratio / 2 },
        { name: 'usedHalfSide', value: (v, r) => (2000 * v.lu) / v.h },
        { name: 'usedPointSeven', value: (v, r) => 0.7 * r.ratio },
      ],
    },
    {
      ask: 'Determine the critical buckling load of the column.',
      pick: 'Pc', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSustainedLoad', value: (v, r) => 1.6 * r.Pc },
        { name: 'leftOutCrackingFactor', value: (v, r) => r.Pc / 0.4 },
        { name: 'includedStiffnessFactor', value: (v, r) => 0.75 * r.Pc },
        { name: 'usedSeventyPercentOfInertia', value: (v, r) => (0.7 / 0.4) * 1.6 * r.Pc },
        { name: 'usedCreepTwice', value: (v, r) => r.Pc / 1.6 },
      ],
    },
    {
      ask: 'Determine the magnified design moment of the column.',
      pick: 'Mc', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutSlenderness', value: (v, r) => v.M2 },
        { name: 'leftOutMomentFactor', value: (v, r) => v.M2 / (1 - v.Pu / (0.75 * r.Pc)) },
        { name: 'leftOutStiffnessReduction', value: (v, r) => Math.max(1, r.Cm / (1 - v.Pu / r.Pc)) * v.M2 },
        { name: 'magnifiedSmallerMoment', value: (v, r) => r.delta * v.M1 },
        { name: 'usedDoubleCurvature', value: (v, r) => ((0.6 - (0.4 * v.M1) / v.M2) / (1 - v.Pu / (0.75 * r.Pc))) * v.M2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Slenderness ratio: kl<sub>u</sub>/r = 1.0(${1000 * v.lu})/(0.30 × ${v.h}) = ${say(r.ratio)}. In single curvature M₁/M₂ is negative in the code, so the limit is 34 + 12(−${v.M1}/${v.M2}) = ${g(r.limit)}, and slenderness counts.`,
    `Stiffness: E<sub>c</sub> = 4700√28 = ${g(r.Ec)} MPa and I<sub>g</sub> = ${v.h}⁴/12 = ${g(r.Ig / 1e6)} × 10⁶ mm⁴. EI = 0.4(${g(r.Ec)})(${g(r.Ig / 1e6)} × 10⁶)/1.6 = ${g(r.EI / 1e12)} × 10¹² N·mm².`,
    `Critical load: P<sub>c</sub> = π²EI/(kl<sub>u</sub>)² = π²(${g(r.EI / 1e12)} × 10¹²)/${1000 * v.lu}² = ${say(r.Pc)} kN.`,
    `Single curvature: C<sub>m</sub> = 0.6 − 0.4(−${v.M1}/${v.M2}) = ${g(r.Cm)}. Magnifier: δ = ${g(r.Cm)}/[1 − ${v.Pu}/(0.75 × ${g(r.Pc)})] = ${g(r.delta)}.`,
    `Design moment: δM₂ = ${g(r.delta)}(${v.M2}) = ${say(r.Mc)} kN·m. This is above the least moment, P<sub>u</sub>(15 + 0.03h) = ${g(r.Mmin)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 406.2.5 — when slenderness may be neglected', 'NSCP 2015 Section 406.6.4 — moment magnification, nonsway frames'],

  // Hand-solved: 5000/105 = 47.62; EI = 0.4(24870)(1250.52e6)/1.6 = 7.775e12; Pc = 3069; delta = 0.84/(1 - 0.39095) = 1.3792; 137.9.
  reference_instance: { vars: { h: 350, lu: 5, M1: 60, M2: 100, Pu: 900 }, answers: ['47.6', '3070', '138'] },

  status: 'verified',
  bank_version: null,
};
