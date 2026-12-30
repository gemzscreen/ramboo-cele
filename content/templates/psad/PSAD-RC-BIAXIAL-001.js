// PSAD-RC-BIAXIAL-001 — column bent about both axes: strength without bending, strength by the reciprocal formula, strength needed about one axis.
// Situation. Original scenario and wording (ROADMAP §3).
import { biaxialColumn } from '../../../js/models/biaxialColumn.js';
import { figBiaxial } from '../../../js/figures/hoistsAndTies.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-BIAXIAL-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.short-columns',
  archetype: 'Column bent about both axes: strength without bending, strength by the reciprocal formula, strength needed about one axis',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 350, max: 600, step: 50, unit: 'mm' },
    S: { min: 2500, max: 10000, step: 100, unit: 'mm²' },
    f: { min: 21, max: 35, step: 7, unit: 'MPa' },
    X: { min: 1200, max: 6000, step: 100, unit: 'kN' },
    Y: { min: 1200, max: 6000, step: 100, unit: 'kN' },
    U: { min: 600, max: 3000, step: 20, unit: 'kN' },
  },
  constraints: [
    { rule: 'common steel', test: (v) => v.S >= 0.015 * v.b * v.b && v.S <= 0.035 * v.b * v.b },
    { rule: 'bending lowers the strength', test: (v) => { let r; try { r = biaxialColumn(v); } catch { return false; } return v.X <= 0.8 * r.O && v.Y <= 0.8 * r.O && v.X >= 0.35 * r.O && v.Y >= 0.35 * r.O && Math.abs(v.X - v.Y) >= 200; } },
    { rule: 'the formula may be used', test: (v) => { let r; try { r = biaxialColumn(v); } catch { return false; } return r.N >= 0.15 * r.O; } },
    { rule: 'a better column is needed and possible', test: (v) => { let r; try { r = biaxialColumn(v); } catch { return false; } return r.Z >= 1.08 * v.X && r.Z <= 0.8 * r.O; } },
  ],

  stem: 'A short square column of {b} mm by {b} mm has {S} mm² of steel with f<sub>y</sub> = 415 MPa, and concrete of {f} MPa. Its load has an eccentricity in both directions. With the eccentricity in the x-direction alone, the nominal strength would be {X} kN. With the one in the y-direction alone, it would be {Y} kN. Use the reciprocal formula of Bresler, 1/P<sub>n</sub> = 1/P<sub>nx</sub> + 1/P<sub>ny</sub> − 1/P<sub>o</sub>.',

  figure: figBiaxial,
  model: biaxialColumn,
  live: null,

  items: [
    {
      ask: 'What is P<sub>o</sub>, the nominal strength with no eccentricity at all? Do not use the limit of 0.80 for tied columns.',
      pick: 'O', unit: 'kN', sig: 3,
      distractors: [
        { name: 'steelNotTakenOff', value: (v, r) => (0.85 * v.f * v.b * v.b + 415 * v.S) / 1000 },
        { name: 'noFactor', value: (v, r) => (v.f * (v.b * v.b - v.S) + 415 * v.S) / 1000 },
        { name: 'tiedLimit', value: (v, r) => 0.8 * r.O },
        { name: 'concreteOnly', value: (v, r) => (0.85 * v.f * (v.b * v.b - v.S)) / 1000 },
        { name: 'designStrength', value: (v, r) => 0.65 * r.O },
        { name: 'designTied', value: (v, r) => 0.52 * r.O },
        { name: 'steelTwice', value: (v, r) => r.O + 0.415 * v.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.O) >= 0.03 * r.O,
    },
    {
      ask: 'What is the nominal strength of the column with both eccentricities?',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'lastTermLeftOut', value: (v, r) => 1 / (1 / v.X + 1 / v.Y) },
        { name: 'smallerOne', value: (v, r) => Math.min(v.X, v.Y) },
        { name: 'sumLessAxial', value: (v, r) => v.X + v.Y - r.O },
        { name: 'lastTermAdded', value: (v, r) => 1 / (1 / v.X + 1 / v.Y + 1 / r.O) },
        { name: 'meanOfTwo', value: (v, r) => (v.X + v.Y) / 2 },
        { name: 'designStrength', value: (v, r) => 0.65 * r.N },
        { name: 'product', value: (v, r) => (v.X * v.Y) / r.O },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
    {
      ask: 'The column must carry a factored load of {U} kN with the same two eccentricities, and φ is 0.65. The strength in the y-direction and P<sub>o</sub> stay the same. What must P<sub>nx</sub> be at least?',
      pick: 'Z', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => 1 / (1 / v.U - 1 / v.Y + 1 / r.O) },
        { name: 'lastTermLeftOut', value: (v, r) => 1 / (0.65 / v.U - 1 / v.Y) },
        { name: 'loadOverPhi', value: (v, r) => v.U / 0.65 },
        { name: 'inProportion', value: (v, r) => (v.X * v.U) / (0.65 * r.N) },
        { name: 'sumOfStrengths', value: (v, r) => v.U / 0.65 + r.O - v.Y },
        { name: 'asBefore', value: (v, r) => v.X },
        { name: 'lastTermSubtracted', value: (v, r) => 1 / (0.65 / v.U - 1 / v.Y - 1 / r.O) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Z) >= 0.03 * r.Z,
    },
  ],

  solution: (v, r) => [
    `P<sub>o</sub> = 0.85f′<sub>c</sub>(A<sub>g</sub> − A<sub>st</sub>) + f<sub>y</sub>A<sub>st</sub> = 0.85(${v.f})(${v.b * v.b} − ${v.S}) + 415(${v.S}) = ${g(1000 * r.O)} N = ${say(r.O)} kN.`,
    `1/P<sub>n</sub> = 1/${v.X} + 1/${v.Y} − 1/${g(r.O)} = ${g(1e6 / r.N)} × 10⁻⁶, so P<sub>n</sub> = ${say(r.N)} kN. This is less than either strength with one eccentricity. The formula is used when P<sub>n</sub> is more than 0.1P<sub>o</sub>, as here.`,
    `P<sub>n</sub> must be ${v.U}/0.65 = ${g(v.U / 0.65)} kN. 1/P<sub>nx</sub> = 1/${g(v.U / 0.65)} − 1/${v.Y} + 1/${g(r.O)} = ${g(1e6 / r.Z)} × 10⁻⁶, so P<sub>nx</sub> = ${say(r.Z)} kN. To move the bars is seldom enough for this. A larger section or more steel also changes P<sub>ny</sub> and P<sub>o</sub>, so the designer must then check again with the new values.`,
  ],

  refs: ['Reinforced concrete: columns with biaxial bending, Bresler reciprocal formula'],

  // Hand-solved: 23.8(156) = 3712.8 + 1660 = 5372.8; 333.333 + 400 - 186.123 = 547.210: 1827.45; 1260/0.65 = 1938.462: 515.873 - 400 + 186.123 = 301.996: 3311.3.
  reference_instance: { vars: { b: 400, S: 4000, f: 28, X: 3000, Y: 2500, U: 1260 }, answers: ['5370', '1830', '3310'] },

  status: 'verified',
  bank_version: null,
};
