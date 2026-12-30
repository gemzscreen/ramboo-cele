// PSAD-RC-ONEWAY-001 — one-way slab: factored moment, steel for one meter, spacing of the bars.
// Situation. Original scenario and wording (ROADMAP §3).
import { oneWaySlab } from '../../../js/models/oneWaySlab.js';
import { figOneWaySlab } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-ONEWAY-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-flexure',
  archetype: 'One-way slab: factored moment, steel for one meter, spacing of the bars',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 3, max: 4.5, step: 0.25, unit: 'm' },
    h: { min: 150, max: 225, step: 25, unit: 'mm' },
    s: { min: 1, max: 2.5, step: 0.25, unit: 'kPa' },
    q: { min: 1.9, max: 4.9, step: 0.5, unit: 'kPa' },
    db: { min: 10, max: 12, step: 2, unit: 'mm' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the slab is at least a twentieth of the span thick', test: (v) => 1000 * v.L <= 20 * v.h },
    { rule: 'the steel is at least 5% above the least the code asks for', test: (v) => { let r; try { r = oneWaySlab(v); } catch { return false; } return r.As >= 1.05 * r.Amin; } },
    { rule: 'the spacing is 120 mm or more, and strength decides it', test: (v) => { let r; try { r = oneWaySlab(v); } catch { return false; } return r.gap >= 120 && r.gap <= 0.97 * 300; } },
  ],

  stem: 'A simply supported one-way slab {h} mm thick spans {L} m. Besides its own weight it carries a dead load of {s} kPa and a live load of {q} kPa. The main bars are {db} mm in diameter with 20 mm of clear cover. f′<sub>c</sub> = {fc} MPa, f<sub>y</sub> = 420 MPa and concrete weighs 24 kN/m³. Use load factors of 1.2 and 1.6, and φ = 0.90.',

  figure: figOneWaySlab,
  model: oneWaySlab,
  live: null,

  items: [
    {
      ask: 'Determine the factored bending moment at midspan for a strip 1 m wide.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutOwnWeight', value: (v, r) => ((1.2 * v.s + 1.6 * v.q) * v.L ** 2) / 8 },
        { name: 'leftOutFactors', value: (v, r) => ((0.024 * v.h + v.s + v.q) * v.L ** 2) / 8 },
        { name: 'usedContinuousSlab', value: (v, r) => (r.wu * v.L ** 2) / 10 },
        { name: 'switchedFactors', value: (v, r) => ((1.6 * (0.024 * v.h + v.s) + 1.2 * v.q) * v.L ** 2) / 8 },
        { name: 'usedFixedEnds', value: (v, r) => (r.wu * v.L ** 2) / 12 },
      ],
    },
    {
      ask: 'Determine the tension steel that the strip needs for this moment.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => (() => { const R = (r.Mu * 1e6) / (1000 * r.d ** 2); return ((0.85 * v.fc) / 420) * (1 - Math.sqrt(1 - (2 * R) / (0.85 * v.fc))) * 1000 * r.d; })() },
        { name: 'usedWholeThickness', value: (v, r) => (r.Mu * 1e6) / (0.9 * 420 * 0.95 * v.h) },
        { name: 'gaveCodeLeast', value: (v, r) => r.Amin },
        { name: 'usedShearPhi', value: (v, r) => (r.As * 0.9) / 0.75 },
        { name: 'usedLeastForBeams', value: (v, r) => (1.4 * 1000 * r.d) / 420 },
      ],
    },
    {
      ask: 'What is the largest spacing of the bars that gives this steel?',
      pick: 'gap', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedDiameterSquared', value: (v, r) => (1000 * v.db ** 2) / r.As },
        { name: 'gaveThreeThicknesses', value: (v, r) => 3 * v.h },
        { name: 'usedCodeLeast', value: (v, r) => (1000 * r.Ab) / r.Amin },
        { name: 'usedShearPhi', value: (v, r) => (750 * r.Ab) / (r.As * 0.9) },
        { name: 'usedRadius', value: (v, r) => (250 * r.Ab) / r.As },
      ],
    },
  ],

  solution: (v, r) => [
    `Own weight: 24(${v.h / 1000}) = ${g(0.024 * v.h)} kPa. w<sub>u</sub> = 1.2(${g(0.024 * v.h)} + ${v.s}) + 1.6(${v.q}) = ${g(r.wu)} kPa.`,
    `M<sub>u</sub> = ${g(r.wu)}(${v.L})²/8 = ${say(r.Mu)} kN·m for each meter of width.`,
    `Effective depth: ${v.h} − 20 − ${v.db}/2 = ${g(r.d)} mm.`,
    `φA<sub>s</sub>f<sub>y</sub>(d − a/2) = M<sub>u</sub> with a = A<sub>s</sub>f<sub>y</sub>/(0.85f′<sub>c</sub>b). Solving: a = ${g(r.a)} mm and A<sub>s</sub> = ${say(r.As)} mm².`,
    `The code’s least steel is 0.0018(1000)(${v.h}) = ${g(r.Amin)} mm², so strength decides. The section is far from its limit for φ = 0.90.`,
    `Spacing: 1000(π/4)(${v.db})²/${g(r.As)} = ${say(r.gap)} mm. This is below the limits of 3h, 450 mm and the 300 mm for crack control; on the site it is rounded down.`,
  ],

  refs: ['NSCP 2015 Section 407: one-way slabs'],

  // Hand-solved: 13.08(12.25)/8 = 20.0; Rn 0.98911: 364; 78.540/0.36361 = 216.
  reference_instance: { vars: { L: 3.5, h: 175, s: 1.5, q: 3.9, db: 10, fc: 21 }, answers: ['20.0', '364', '216'] },

  status: 'verified',
  bank_version: null,
};
