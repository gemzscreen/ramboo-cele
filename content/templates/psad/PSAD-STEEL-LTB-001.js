// PSAD-STEEL-LTB-001 — beam with a long unbraced length: plastic moment, reduced design moment, factored load.
// Situation. Original scenario and wording (ROADMAP §3).
import { steelBeamLtb } from '../../../js/models/steelBeamLtb.js';
import { figLtbBeam } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-LTB-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Beam with a long unbraced length: plastic moment, reduced design moment, factored load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Zx: { min: 1200, max: 2600, step: 50, unit: '×10³ mm³' },
    Sx: { min: 1050, max: 2350, step: 50, unit: '×10³ mm³' },
    Lp: { min: 1.8, max: 2.8, step: 0.1, unit: 'm' },
    Lr: { min: 5.5, max: 8.5, step: 0.1, unit: 'm' },
    Lb: { min: 3, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'plastic modulus 9 to 16% above the elastic one', test: (v) => v.Zx >= 1.09 * v.Sx && v.Zx <= 1.16 * v.Sx },
    { rule: 'the unbraced length is well between the limits', test: (v) => v.Lr > v.Lp && v.Lb >= v.Lp + 0.25 * (v.Lr - v.Lp) && v.Lb <= v.Lp + 0.85 * (v.Lr - v.Lp) },
    { rule: 'L<sub>r</sub> is 2.6 to 3.4 times L<sub>p</sub>', test: (v) => v.Lr >= 2.6 * v.Lp && v.Lr <= 3.4 * v.Lp },
  ],

  stem: 'A compact wide-flange beam of A36 steel (F<sub>y</sub> = 248 MPa) is simply supported and bends about its strong axis. Its compression flange is braced laterally only at the two supports and at midspan, so the unbraced length is {Lb} m, half of the span. The section has Z<sub>x</sub> = {Zx} × 10³ mm³, S<sub>x</sub> = {Sx} × 10³ mm³, L<sub>p</sub> = {Lp} m and L<sub>r</sub> = {Lr} m. Use LRFD with φ<sub>b</sub> = 0.90, and conservatively take C<sub>b</sub> = 1.0.',

  figure: figLtbBeam,
  model: steelBeamLtb,
  live: null,

  items: [
    {
      ask: 'Determine the plastic moment of the section.',
      pick: 'Mp', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedElasticModulus', value: (v, r) => 0.248 * v.Sx },
        { name: 'usedResistanceFactor', value: (v, r) => 0.9 * r.Mp },
        { name: 'usedSeventyPercent', value: (v, r) => r.Me },
        { name: 'usedTwoThirds', value: (v, r) => (2 * r.Mp) / 3 },
        { name: 'usedUltimateStress', value: (v, r) => (r.Mp * 400) / 248 },
      ],
    },
    {
      ask: 'Determine the design moment strength of the beam.',
      pick: 'design', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutBuckling', value: (v, r) => 0.9 * r.Mp },
        { name: 'gaveNominal', value: (v, r) => r.Mn },
        { name: 'usedElasticLimit', value: (v, r) => 0.9 * r.Me },
        { name: 'leftOutSeventyPercent', value: (v, r) => 0.9 * (r.Mp - ((r.Mp - 0.248 * v.Sx) * (v.Lb - v.Lp)) / (v.Lr - v.Lp)) },
        { name: 'usedRatioOfLengths', value: (v, r) => (0.9 * r.Mp * v.Lp) / v.Lb },
      ],
    },
    {
      ask: 'Determine the largest factored uniform load on the beam, including its own weight, based on this design moment.',
      pick: 'w', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'usedHalfSpan', value: (v, r) => 4 * r.w },
        { name: 'leftOutBuckling', value: (v, r) => (7.2 * r.Mp) / (2 * v.Lb) ** 2 },
        { name: 'gaveNominal', value: (v, r) => r.w / 0.9 },
        { name: 'usedFixedEnds', value: (v, r) => 1.5 * r.w },
        { name: 'usedMidspanLoad', value: (v, r) => r.w / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Plastic moment: M<sub>p</sub> = F<sub>y</sub>Z<sub>x</sub> = 248(${v.Zx} × 10³) = ${say(r.Mp)} kN·m.`,
    `L<sub>b</sub> = ${v.Lb} m is between L<sub>p</sub> and L<sub>r</sub>, so the strength drops along a straight line from M<sub>p</sub> to 0.7F<sub>y</sub>S<sub>x</sub> = ${g(r.Me)} kN·m.`,
    `M<sub>n</sub> = ${g(r.Mp)} − (${g(r.Mp)} − ${g(r.Me)})(${v.Lb} − ${v.Lp})/(${v.Lr} − ${v.Lp}) = ${g(r.Mn)} kN·m.`,
    `Design moment: 0.90(${g(r.Mn)}) = ${say(r.design)} kN·m.`,
    `Span ${2 * v.Lb} m: w = 8M/L² = 8(${g(r.design)})/${2 * v.Lb}² = ${say(r.w)} kN/m. With C<sub>b</sub> computed for this loading and bracing, about 1.30, the strength would be higher, but never above M<sub>p</sub>.`,
  ],

  refs: ['NSCP 2015 Section 506.2 — compact I-shaped members, lateral-torsional buckling'],

  // Hand-solved: 248(1.8) = 446.4; 446.4 - 168.64(2.6/5.2) = 362.08, × 0.9 = 325.87; 8(325.87)/100 = 26.07.
  reference_instance: { vars: { Zx: 1800, Sx: 1600, Lp: 2.4, Lr: 7.6, Lb: 5 }, answers: ['446', '326', '26.1'] },

  status: 'verified',
  bank_version: null,
};
