// PSAD-FTG-BEARING-001 — column on a footing: bearing strength of both, dowel area.
// Situation. Original scenario and wording (ROADMAP §3).
import { columnBearing } from '../../../js/models/columnBearing.js';
import { figColumnFooting } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-BEARING-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.isolated-footings',
  archetype: 'Column on a footing: bearing strength of both, dowel area',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    c: { min: 300, max: 550, step: 50, unit: 'mm' },
    B: { min: 2000, max: 4000, step: 100, unit: 'mm' },
    h: { min: 500, max: 900, step: 50, unit: 'mm' },
    fc: { min: 28, max: 42, step: 7, unit: 'MPa' },
    ff: { min: 21, max: 28, step: 1, unit: 'MPa' },
    fy: { min: 415, max: 415, step: 5, unit: 'MPa' },
    P: { min: 1200, max: 7000, step: 50, unit: 'kN' },
  },
  constraints: [
    { rule: 'the concrete of the column alone is not enough, but nearly', test: (v) => { let r; try { r = columnBearing(v); } catch { return false; } return r.need >= 1.15 * r.least && r.need <= 0.018 * r.A1; } },
    { rule: 'the soil pressure is 450 kPa or less and the footing is safe in punching shear', test: (v) => { const d = v.h - 90; return (v.P * 1000) / v.B ** 2 <= 0.45 && v.P * 1000 * (1 - ((v.c + d) / v.B) ** 2) <= 0.75 * 0.33 * Math.sqrt(v.ff) * 4 * (v.c + d) * d; } },
    { rule: 'the footing spreads the load', test: (v) => { let r; try { r = columnBearing(v); } catch { return false; } return r.k >= 1.3 && r.foot >= 1.03 * r.col || r.k >= 1.3 && r.foot <= 0.97 * r.col; } },
  ],

  stem: 'A square concrete column with sides of {c} mm stands at the middle of a square footing with sides of {B:comma} mm and a depth of {h} mm. Use f′<sub>c</sub> = {fc} MPa for the column, {ff} MPa for the footing, and f<sub>y</sub> = {fy} MPa. The factored load is {P:comma} kN, without moment. By NSCP 2015 the design bearing strength is φ(0.85f′<sub>c</sub>A<sub>1</sub>) with φ = 0.65. For the footing it is multiplied by √(A<sub>2</sub>/A<sub>1</sub>), not more than 2, where A<sub>2</sub> is the lower base of the largest pyramid that fits inside the footing, with the column area as its top and sides that spread 2 horizontal to 1 vertical. Check only the transfer of force at the base of the column.',

  figure: figColumnFooting,
  model: columnBearing,
  live: null,

  items: [
    {
      ask: 'Determine the design bearing strength of the column concrete at its base.',
      pick: 'col', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedFooting', value: (v, r) => r.foot },
        { name: 'leftOutPhi', value: (v, r) => r.col / 0.65 },
        { name: 'leftOutStressFactor', value: (v, r) => r.col / 0.85 },
        { name: 'usedFootingConcrete', value: (v, r) => r.foot / r.k },
        { name: 'multipliedBySpread', value: (v, r) => r.col * r.k },
        { name: 'usedBeamFactor', value: (v, r) => (r.col * 0.9) / 0.65 },
      ],
    },
    {
      ask: 'Determine the design bearing strength of the footing concrete under the column.',
      pick: 'foot', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSpread', value: (v, r) => r.foot / r.k },
        { name: 'gaveColumn', value: (v, r) => r.col },
        { name: 'usedColumnConcrete', value: (v, r) => (r.foot * v.fc) / v.ff },
        { name: 'leftOutPhi', value: (v, r) => r.foot / 0.65 },
        { name: 'leftOutStressFactor', value: (v, r) => r.foot / 0.85 },
        { name: 'leftOutLimit', value: (v, r) => ((r.foot / r.k) * Math.min(v.B, v.c + 4 * v.h)) / v.c },
      ],
    },
    {
      ask: 'Dowels must carry the part of the load that is more than the smaller of these strengths, at a design stress of 0.65f<sub>y</sub>. Their area must be at least 0.005 times the column area. Determine the required dowel area.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'usedLeastArea', value: (v, r) => r.least },
        { name: 'leftOutPhi', value: (v, r) => r.need * 0.65 },
        { name: 'usedLargerStrength', value: (v, r) => (Math.abs(v.P - Math.max(r.col, r.foot)) * 1000) / (0.65 * v.fy) },
        { name: 'usedOnePercent', value: (v, r) => 0.01 * r.A1 },
        { name: 'addedLeastArea', value: (v, r) => r.need + r.least },
        { name: 'usedTensionFactor', value: (v, r) => (r.need * 0.65) / 0.9 },
      ],
      valid: (x) => x > 100,
    },
  ],

  solution: (v, r) => [
    `Column: 0.65(0.85)(${v.fc})(${v.c})²/1000 = ${say(r.col)} kN.`,
    `Pyramid: ${v.c} + 4(${v.h}) = ${v.c + 4 * v.h} mm, and the footing has ${v.B} mm, so the side of A<sub>2</sub> is ${Math.min(v.B, v.c + 4 * v.h)} mm. √(A<sub>2</sub>/A<sub>1</sub>) = ${Math.min(v.B, v.c + 4 * v.h)}/${v.c} = ${g(Math.min(v.B, v.c + 4 * v.h) / v.c)}${Math.min(v.B, v.c + 4 * v.h) / v.c > 2 ? ', so 2 is used' : ''}.`,
    `Footing: 0.65(0.85)(${v.ff})(${v.c})²(${g(r.k)})/1000 = ${say(r.foot)} kN.`,
    `Dowels: (${v.P} − ${g(r.weak)})(1000)/[0.65(${v.fy})] = ${say(r.need)} mm². The least area is 0.005(${v.c})² = ${g(r.least)} mm², so the first value governs.`,
  ],

  refs: ['NSCP 2015 Sections 422.8 and 416.3: bearing strength, force transfer at the base of a column'],

  // Hand-solved: 0.5525(35)(0.16) = 3094 kN; 0.5525(21)(0.16)(2) = 3713 kN; 506,000/269.75 = 1876.
  reference_instance: { vars: { c: 400, B: 3000, h: 800, fc: 35, ff: 21, fy: 415, P: 3600 }, answers: ['3090', '3710', '1880'] },

  status: 'verified',
  bank_version: null,
};
