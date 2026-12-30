// PSAD-RC-COLUMNSHEAR-001 — column in shear: strength of the concrete with compression and with uplift, spacing of ties.
// Situation. Original scenario and wording (ROADMAP §3).
import { columnShear } from '../../../js/models/columnShear.js';
import { figColumnShear } from '../../../js/figures/spansAndStrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-COLUMNSHEAR-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.beam-shear',
  archetype: 'Column in shear: strength of the concrete with compression and with uplift, spacing of ties',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 300, max: 500, step: 50, unit: 'mm' },
    h: { min: 400, max: 600, step: 50, unit: 'mm' },
    d: { min: 340, max: 540, step: 50, unit: 'mm' },
    fc: { min: 21, max: 35, step: 1, unit: 'MPa' },
    fyt: { min: 275, max: 414, step: 139, unit: 'MPa' },
    N: { min: 600, max: 2400, step: 50, unit: 'kN' },
    T: { min: 60, max: 300, step: 10, unit: 'kN' },
    V: { min: 150, max: 420, step: 5, unit: 'kN' },
    Av: { min: 236, max: 339, step: 103, unit: 'mm²' },
  },
  constraints: [
    { rule: 'the effective depth fits', test: (v) => v.d === v.h - 60 },
    { rule: 'a common concrete', test: (v) => [21, 24, 28, 35].includes(v.fc) },
    { rule: 'the axial loads fit the section', test: (v) => v.N * 1000 >= 0.15 * v.fc * v.b * v.h && v.N * 1000 <= 0.35 * v.fc * v.b * v.h && 1000 * v.T >= 0.35 * v.b * v.h && 1000 * v.T <= 1.2 * v.b * v.h },
    { rule: 'the ties are 60 mm to d/2 apart and not overloaded', test: (v) => { let r; try { r = columnShear(v); } catch { return false; } return r.s >= 60 && r.s <= v.d / 2 && 1000 * r.Vs <= 0.33 * Math.sqrt(v.fc) * v.b * v.d; } },
  ],

  stem: 'A column of a building has a section {b} mm wide and {h} mm deep in the direction of the shear, with d = {d} mm. f′<sub>c</sub> = {fc} MPa, normal-weight concrete. In one load combination the factored axial load is a compression of {N} kN. In another one, the building sways the other way and the column is pulled with {T} kN. For compression V<sub>c</sub> = 0.17(1 + N<sub>u</sub>/14A<sub>g</sub>)√f′<sub>c</sub> b<sub>w</sub>d, and for tension V<sub>c</sub> = 0.17(1 + 0.29N<sub>u</sub>/A<sub>g</sub>)√f′<sub>c</sub> b<sub>w</sub>d, with N<sub>u</sub> negative. Use φ = 0.75.',

  figure: figColumnShear,
  model: columnShear,
  live: null,

  items: [
    {
      ask: 'Determine φV<sub>c</sub> with the compression.',
      pick: 'Fc', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noAxial', value: (v, r) => r.F0 },
        { name: 'leftOutPhi', value: (v, r) => r.Fc / 0.75 },
        { name: 'usedTensionRule', value: (v, r) => r.F0 * (1 + (290 * v.N) / r.A) },
        { name: 'subtracted', value: (v, r) => 2 * r.F0 - r.Fc },
        { name: 'wholeDepth', value: (v, r) => (r.Fc * v.h) / v.d },
        { name: 'halfOnly', value: (v, r) => r.Fc / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fc) >= 0.03 * r.Fc,
    },
    {
      ask: 'Determine φV<sub>c</sub> with the tension.',
      pick: 'Ft', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noAxial', value: (v, r) => r.F0 },
        { name: 'leftOutPhi', value: (v, r) => r.Ft / 0.75 },
        { name: 'compressionRule', value: (v, r) => r.F0 * (1 - (1000 * v.T) / (14 * r.A)) },
        { name: 'added', value: (v, r) => 2 * r.F0 - r.Ft },
        { name: 'wholeStress', value: (v, r) => r.F0 * (1 - (1000 * v.T) / r.A) },
        { name: 'wholeDepth', value: (v, r) => (r.Ft * v.h) / v.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Ft) >= 0.03 * r.Ft,
    },
    {
      ask: 'With this tension, the factored shear is {V} kN. The ties have f<sub>yt</sub> = {fyt} MPa and three legs in the direction of the shear, {Av} mm² in all. What is the largest spacing of the ties that gives enough strength?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noConcrete', value: (v, r) => (0.75 * v.Av * v.fyt * v.d) / (1000 * v.V) },
        { name: 'noTension', value: (v, r) => (v.Av * v.fyt * v.d) / (1000 * (v.V / 0.75 - r.V0)) },
        { name: 'phiForgotten', value: (v, r) => (v.Av * v.fyt * v.d) / (1000 * (v.V - r.Ft)) },
        { name: 'oneLeg', value: (v, r) => r.s / 3 },
        { name: 'twoLegs', value: (v, r) => (2 * r.s) / 3 },
        { name: 'noPhiAtAll', value: (v, r) => (v.Av * v.fyt * v.d) / (1000 * (v.V - r.Vt)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `A<sub>g</sub> = ${v.b}(${v.h}) = ${r.A} mm². The factor is 1 + ${1000 * v.N}/[14(${r.A})] = ${g(1 + (1000 * v.N) / (14 * r.A))}. φV<sub>c</sub> = 0.75(0.17)(${g(1 + (1000 * v.N) / (14 * r.A))})√${v.fc}(${v.b})(${v.d})/1000 = ${say(r.Fc)} kN. Compression closes the cracks and helps.`,
    `The factor is now 1 − 0.29(${1000 * v.T})/${r.A} = ${g(1 - (290 * v.T) / r.A)}. φV<sub>c</sub> = ${g(r.F0)}(${g(1 - (290 * v.T) / r.A)}) = ${say(r.Ft)} kN, where ${g(r.F0)} kN is the strength without axial load.`,
    `V<sub>s</sub> = ${v.V}/0.75 − ${g(r.Vt)} = ${g(r.Vs)} kN. s = A<sub>v</sub>f<sub>yt</sub>d/V<sub>s</sub> = ${v.Av}(${v.fyt})(${v.d})/${g(1000 * r.Vs)} = ${say(r.s)} mm. This is not more than the code limit d/2 = ${v.d / 2} mm. The rules for columns in earthquakes may ask for a smaller spacing near the ends.`,
  ],

  refs: ['NSCP 2015, Sections 422.5.6, 422.5.7 and 422.5.10: shear with axial load'],

  // Hand-solved: A = 200 000, V0 = 0.17 sqrt28 (176) = 158.322; 0.75: 118.742; 1 + 1000/2800 = 1.357143; 1 - 0.29(0.8) = 0.768; Vs = 250/0.75 - 121.591.
  reference_instance: { vars: { b: 400, h: 500, d: 440, fc: 28, fyt: 275, N: 1000, T: 160, V: 250, Av: 339 }, answers: ['161', '91.2', '194'] },

  status: 'verified',
  bank_version: null,
};
