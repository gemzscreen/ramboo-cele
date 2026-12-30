// PSAD-RC-TBEAM-001 — T-beam with the stress block in the web.
// Situation. Original scenario and wording (ROADMAP §3).
import { teeBeam } from '../../../js/models/teeBeam.js';
import { figTeeBeam } from '../../../js/figures/structures.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-RC-TBEAM-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.t-beams',
  archetype: 'Reinforced concrete T-beam: steel for the flange, stress block, design moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    bf: { min: 600, max: 1000, step: 50, unit: 'mm' },
    hf: { min: 80, max: 120, step: 10, unit: 'mm' },
    bw: { min: 250, max: 400, step: 50, unit: 'mm' },
    d: { min: 450, max: 700, step: 25, unit: 'mm' },
    n: { min: 6, max: 10, step: 2, unit: 'bars' },
    db: { min: 25, max: 32, step: 1, unit: 'mm' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
    fy: { min: 276, max: 414, step: 138, unit: 'MPa' },
  },
  constraints: [
    { rule: 'bars of 25, 28 or 32 mm', test: (v) => [25, 28, 32].includes(v.db) },
    { rule: 'bars fit in two layers (40 mm cover and 10 mm stirrups, clear spacing of one bar diameter)', test: (v) => (v.bw - 100 - (v.n / 2) * v.db) / (v.n / 2 - 1) >= Math.max(25, v.db) },
    { rule: 'stress block reaches at least 15 mm below the flange', test: (v) => { const r = teeBeam(v); return r.Asw > 0 && r.a >= v.hf + 15; } },
    { rule: 'tension-controlled with margin (net tensile strain >= 0.006)', test: (v) => teeBeam(v).et >= 0.006 },
  ],

  stem: 'A floor beam of a parking building acts with its slab as a T-beam. The effective flange is {bf} mm wide and {hf} mm thick, the web is {bw} mm wide, and the effective depth to the centroid of the steel is {d} mm. '
    + 'The tension steel is {n} bars of {db} mm diameter in two layers. Use f′<sub>c</sub> = {fc} MPa, f<sub>y</sub> = {fy} MPa and β<sub>1</sub> = 0.85, and take the net tensile strain at the centroid of the steel. The moment is positive, with the flange in compression.',

  figure: figTeeBeam,
  model: teeBeam,
  live: null,

  items: [
    {
      ask: 'Determine the part of the tension steel that balances the compression in the overhanging parts of the flange.',
      pick: 'Asf', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedTheWholeFlange', value: (v, r) => (0.85 * v.fc * v.bf * v.hf) / v.fy },
        { name: 'forgotTheFactor', value: (v, r) => r.Asf / 0.85 },
        { name: 'usedOneSideOnly', value: (v, r) => r.Asf / 2 },
        { name: 'gaveTheSteelForTheWeb', value: (v, r) => r.Asw },
        { name: 'gaveAllTheSteel', value: (v, r) => r.As },
      ],
    },
    {
      ask: 'Determine the depth of the equivalent rectangular stress block.',
      pick: 'a', unit: 'mm', sig: 3,
      distractors: [
        { name: 'tookRectangularBeamOfFlangeWidth', value: (v, r) => r.aFlange },
        { name: 'gaveDepthOfTheNeutralAxis', value: (v, r) => r.c },
        { name: 'gaveTheFlangeThickness', value: (v, r) => v.hf },
        { name: 'usedWebWidthForAllTheSteel', value: (v, r) => (r.As * v.fy) / (0.85 * v.fc * v.bw) },
        { name: 'measuredBelowTheFlange', value: (v, r) => r.a - v.hf },
      ],
    },
    {
      ask: 'Determine the design moment strength of the beam.',
      pick: 'phiMn', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'gaveTheNominalStrength', value: (v, r) => r.Mn },
        { name: 'countedTheWebOnly', value: (v, r) => 0.9 * r.Mw },
        { name: 'countedTheFlangeOnly', value: (v, r) => 0.9 * r.Mf },
        { name: 'usedReductionForShear', value: (v, r) => 0.75 * r.Mn },
        { name: 'usedDepthOfTheBlockTwice', value: (v, r) => (0.9 * r.As * v.fy * (v.d - r.a)) / 1e6 },
      ],
    },
  ],

  solution: (v, r) => [
    `A<sub>s</sub> = ${v.n}π(${v.db})²/4 = ${g(r.As)} mm². If the block stayed in the flange, its depth would be ${g(r.As)}(${v.fy})/[0.85(${v.fc})(${v.bf})] = ${g(r.aFlange)} mm, more than the ${v.hf} mm flange. The block reaches into the web, so the beam is analysed as a T-beam.`,
    `Overhanging flange: A<sub>sf</sub> = 0.85f′<sub>c</sub>(b<sub>f</sub> − b<sub>w</sub>)h<sub>f</sub>/f<sub>y</sub> = 0.85(${v.fc})(${v.bf} − ${v.bw})(${v.hf})/${v.fy} = ${say(r.Asf)} mm².`,
    `Web: the remaining ${g(r.As)} − ${g(r.Asf)} = ${g(r.Asw)} mm² gives a = ${g(r.Asw)}(${v.fy})/[0.85(${v.fc})(${v.bw})] = ${f(r.a)} mm.`,
    `c = a/β<sub>1</sub> = ${g(r.c)} mm and ε<sub>t</sub> = 0.003(${v.d} − ${g(r.c)})/${g(r.c)} = ${g(r.et)}, more than 0.005. The steel yields and φ = 0.90.`,
    `M<sub>n</sub> = A<sub>sf</sub>f<sub>y</sub>(d − h<sub>f</sub>/2) + A<sub>sw</sub>f<sub>y</sub>(d − a/2) = ${g(r.Mf)} + ${g(r.Mw)} = ${g(r.Mn)} kN·m, so φM<sub>n</sub> = 0.90(${g(r.Mn)}) = ${say(r.phiMn)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 422.2: equivalent rectangular stress block', 'NSCP 2015 Section 421.2: φ = 0.90 when tension-controlled'],

  // Hand-solved: As = 3694.5; Asf = 0.85(21)(500)(100)/414 = 2155.8; Asw = 1538.7, a = 118.96; Mf = 401.6, Mw = 280.6; 0.9(682.2) = 614.
  reference_instance: { vars: { bf: 800, hf: 100, bw: 300, d: 500, n: 6, db: 28, fc: 21, fy: 414 }, answers: ['2160', '119', '614'] },

  status: 'verified',
  bank_version: null,
};
