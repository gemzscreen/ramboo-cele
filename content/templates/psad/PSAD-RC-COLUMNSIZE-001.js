// PSAD-RC-COLUMNSIZE-001 — square tied column to be sized: factored load, least side, steel with a chosen side.
// Situation. Original scenario and wording (ROADMAP §3).
import { columnSize } from '../../../js/models/columnSize.js';
import { figTiedSquare } from '../../../js/figures/slabsAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-COLUMNSIZE-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.short-columns',
  archetype: 'Square tied column to be sized: factored load, least side, steel with a chosen side',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 700, max: 2200, step: 50, unit: 'kN' },
    L: { min: 400, max: 1600, step: 50, unit: 'kN' },
    g: { min: 1.5, max: 3, step: 0.5, unit: '%' },
    h: { min: 300, max: 600, step: 50, unit: 'mm' },
  },
  constraints: [
    { rule: 'the side chosen needs between 1 and 4 percent of steel', test: (v) => { let r; try { r = columnSize(v); } catch { return false; } return r.gh >= 1.05 && r.gh <= 4 && Math.abs(v.h - r.s) >= 0.03 * r.s; } },
    { rule: 'the live load is a usual share', test: (v) => v.L >= 0.4 * v.D && v.L <= 0.9 * v.D },
  ],

  stem: 'An inner column of a parking building is short and square, with ties. It carries an axial dead load of {D} kN and an axial live load of {L} kN, with no moment worth counting. The load combinations to be checked are 1.4D and 1.2D + 1.6L. f′<sub>c</sub> = 28 MPa, f<sub>y</sub> = 415 MPa. Use φP<sub>n,max</sub> = 0.80φ[0.85f′<sub>c</sub>(A<sub>g</sub> − A<sub>st</sub>) + f<sub>y</sub>A<sub>st</sub>] with φ = 0.65.',

  figure: figTiedSquare,
  model: columnSize,
  live: null,

  items: [
    {
      ask: 'Determine the factored axial load.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noFactors', value: (v, r) => v.D + v.L },
        { name: 'deadOnly', value: (v, r) => 1.4 * v.D },
        { name: 'oldFactors', value: (v, r) => 1.4 * v.D + 1.7 * v.L },
        { name: 'turned', value: (v, r) => 1.6 * v.D + 1.2 * v.L },
        { name: 'oneFourAll', value: (v, r) => 1.4 * (v.D + v.L) },
        { name: 'oneTwoAll', value: (v, r) => 1.2 * (v.D + v.L) },
        { name: 'liveOnce', value: (v, r) => 1.2 * v.D + v.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.02 * r.P,
    },
    {
      ask: 'What is the least side of the column, before it is rounded up, if the steel ratio shall be {g}%?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noEight', value: (v, r) => r.s * Math.sqrt(0.8) },
        { name: 'noPhi', value: (v, r) => r.s * Math.sqrt(0.65) },
        { name: 'noFactors', value: (v, r) => r.s * Math.sqrt((v.D + v.L) / r.P) },
        { name: 'noSteel', value: (v, r) => Math.sqrt((1000 * r.P) / (0.52 * 0.85 * 28)) },
        { name: 'spiral', value: (v, r) => Math.sqrt((1000 * r.P) / (0.85 * 0.75 * (0.85 * 28 * (1 - v.g / 100) + 4.15 * v.g))) },
        { name: 'noConcreteFactor', value: (v, r) => Math.sqrt((1000 * r.P) / (0.52 * (28 * (1 - v.g / 100) + 4.15 * v.g))) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.02 * r.s,
    },
    {
      ask: 'The architect asks for a side of {h} mm. Which area of steel does the column then need?',
      pick: 'A', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'wantedRatio', value: (v, r) => (v.g * v.h * v.h) / 100 },
        { name: 'leastSteel', value: (v, r) => (v.h * v.h) / 100 },
        { name: 'concreteKept', value: (v, r) => ((1000 * r.P) / 0.52 - 0.85 * 28 * v.h * v.h) / 415 },
        { name: 'noEight', value: (v, r) => ((1000 * r.P) / 0.65 - 0.85 * 28 * v.h * v.h) / (415 - 0.85 * 28) },
        { name: 'spiral', value: (v, r) => ((1000 * r.P) / 0.6375 - 0.85 * 28 * v.h * v.h) / (415 - 0.85 * 28) },
        { name: 'oldFactors', value: (v, r) => ((1000 * (1.4 * v.D + 1.7 * v.L)) / 0.52 - 0.85 * 28 * v.h * v.h) / (415 - 0.85 * 28) },
        { name: 'mostSteel', value: (v, r) => 0.08 * v.h * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.04 * r.A,
    },
  ],

  solution: (v, r) => [
    `1.4D = ${g(1.4 * v.D)} kN. 1.2D + 1.6L = 1.2(${v.D}) + 1.6(${v.L}) = ${say(r.P)} kN governs.`,
    `Per square millimeter of column the strength is 0.80(0.65)[23.8(1 − ${v.g / 100}) + 415(${v.g / 100})] = ${g((1000 * r.P) / r.Ag)} MPa. A<sub>g</sub> = ${g(1000 * r.P)}/${g((1000 * r.P) / r.Ag)} = ${g(r.Ag)} mm², a side of ${say(r.s)} mm.`,
    `With ${v.h} mm: ${g(1000 * r.P)}/0.52 = 23.8(${v.h * v.h}) + (415 − 23.8)A<sub>st</sub>, so A<sub>st</sub> = ${say(r.A)} mm². This is ${g(r.gh)}% of the column, within the limits of 1% and 8%. Above about 4% the bars become hard to splice.`,
  ],

  refs: ['NSCP 2015 Section 405.3: load combinations; Section 422.4.2: maximum axial strength'],

  // Hand-solved: 1000 and 600 kN, 2%, 350 mm: 2160; 362.42; 3165.5.
  reference_instance: { vars: { D: 1000, L: 600, g: 2, h: 350 }, answers: ['2160', '362', '3170'] },

  status: 'verified',
  bank_version: null,
};
