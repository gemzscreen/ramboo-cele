// PSAD-STEEL-WHITMORE-001 — gusset plate behind a brace: width that works, strength in yielding, strength in buckling.
// Situation. Original scenario and wording (ROADMAP §3).
import { whitmore } from '../../../js/models/whitmore.js';
import { figGusset } from '../../../js/figures/liftsAndGussets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-WHITMORE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Gusset plate behind a brace: width that works, strength in yielding, strength in buckling',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s: { min: 80, max: 140, step: 10, unit: 'mm' },
    l: { min: 150, max: 300, step: 30, unit: 'mm' },
    t: { min: 10, max: 20, step: 2, unit: 'mm' },
    u: { min: 180, max: 400, step: 10, unit: 'mm' },
    Fy: { min: 248, max: 248, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the plate is slender but not extreme', test: (v) => { let r; try { r = whitmore(v); } catch { return false; } return r.k >= 40 && r.k <= 110; } },
  ],

  stem: 'A brace is bolted to a steel gusset plate {t} mm thick with two rows of bolts. The rows are {s} mm apart, and each is {l} mm long from the first bolt to the last. Take the force as spreading into the plate at 30° to each side of a row, from the first bolt to the line through the last bolts. This width stays inside the plate. Behind the last bolts, {u} mm of the plate are free to bend out of its plane. Use F<sub>y</sub> = {Fy} MPa, E = 200 GPa, K = 0.65 and φ = 0.90.',

  figure: figGusset,
  model: whitmore,
  live: null,

  items: [
    {
      ask: 'Determine the width of the plate that works at the line through the last bolts.',
      pick: 'w', unit: 'mm', sig: 3,
      distractors: [
        { name: 'spreadOneSide', value: (v, r) => v.s + v.l * Math.tan(Math.PI / 6) },
        { name: 'leftOutRows', value: (v, r) => r.w - v.s },
        { name: 'used60', value: (v, r) => v.s + 2 * v.l * Math.tan(Math.PI / 3) },
        { name: 'used45', value: (v, r) => v.s + 2 * v.l },
        { name: 'usedSine', value: (v, r) => v.s + v.l },
        { name: 'usedCosine', value: (v, r) => v.s + 2 * v.l * Math.cos(Math.PI / 6) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.03 * r.w,
    },
    {
      ask: 'Determine the design strength of this width in yielding.',
      pick: 'Py', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.Py / 0.9 },
        { name: 'leftOutSpread', value: (v, r) => (r.Py * v.s) / r.w },
        { name: 'usedRupturePhi', value: (v, r) => (0.75 * r.Py) / 0.9 },
        { name: 'leftOutRows', value: (v, r) => (r.Py * (r.w - v.s)) / r.w },
        { name: 'usedShear', value: (v, r) => 0.6 * r.Py },
        { name: 'usedLength', value: (v, r) => (0.9 * v.Fy * v.l * v.t) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Py) >= 0.03 * r.Py,
    },
    {
      ask: 'The brace now pushes. Determine the design strength of this width in buckling.',
      pick: 'Pb', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noBuckling', value: (v, r) => r.Py },
        { name: 'leftOutPhi', value: (v, r) => r.Pb / 0.9 },
        { name: 'usedFullLength', value: (v, r) => (0.9 * 0.658 ** (v.Fy * 0.65 ** -2 / r.Fe) * v.Fy * r.w * v.t) / 1000 },
        { name: 'eulerOnly', value: (v, r) => (0.9 * Math.min(0.877 * r.Fe, 2 * v.Fy) * r.w * v.t) / 1000 },
        { name: 'leftOutSpread', value: (v, r) => (r.Pb * v.s) / r.w },
        { name: 'usedFixedFree', value: (v, r) => (0.9 * v.Fy * r.w * v.t * 0.658 ** ((4 * v.Fy) / r.Fe)) / 1000 },
        { name: 'halfOfYield', value: (v, r) => r.Py / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pb) >= 0.03 * r.Pb,
    },
  ],

  solution: (v, r) => [
    `Each side gains ${v.l} tan 30° = ${g(v.l * Math.tan(Math.PI / 6))} mm: ${v.s} + 2(${g(v.l * Math.tan(Math.PI / 6))}) = ${say(r.w)} mm. This is called the Whitmore width.`,
    `φP<sub>n</sub> = 0.90(${v.Fy})(${g(r.w)})(${v.t})/1000 = ${say(r.Py)} kN.`,
    `Bending out of its plane, the plate has r = t/√12 = ${g(v.t / Math.sqrt(12))} mm and KL/r = 0.65(${v.u})/${g(v.t / Math.sqrt(12))} = ${g(r.k)}. F<sub>e</sub> = π²E/(KL/r)² = ${g(r.Fe)} MPa and F<sub>cr</sub> = 0.658<sup>${v.Fy}/${g(r.Fe)}</sup>(${v.Fy}) = ${g(r.Fc)} MPa. φP<sub>n</sub> = 0.90(${g(r.Fc)})(${g(r.w)})(${v.t})/1000 = ${say(r.Pb)} kN.`,
  ],

  refs: ['NSCP 2015 Chapter 5: tension yielding and flexural buckling', 'Whitmore section of a gusset plate'],

  // Hand-solved: 331; 886; 750.
  reference_instance: { vars: { s: 100, l: 200, t: 12, u: 300, Fy: 248 }, answers: ['331', '886', '750'] },

  status: 'verified',
  bank_version: null,
};
