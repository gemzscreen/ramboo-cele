// PSAD-STEEL-LACING-001 — lacing of a built-up column: force in a bar, least thickness, strength of the bar.
// Situation. Original scenario and wording (ROADMAP §3).
import { laceBars } from '../../../js/models/laceBars.js';
import { figLacing } from '../../../js/figures/hooksAndLacing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-LACING-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.compression-members',
  archetype: 'Lacing of a built-up column: force in a bar, least thickness, strength of the bar',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P: { min: 1000, max: 4000, step: 50, unit: 'kN' },
    a: { min: 200, max: 360, step: 10, unit: 'mm' },
    w: { min: 50, max: 80, step: 5, unit: 'mm' },
    t: { min: 8, max: 16, step: 1, unit: 'mm' },
    q: { min: 60, max: 70, step: 5, unit: '°' },
    Fy: { min: 248, max: 249, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'one grade of steel', test: (v) => v.Fy === 248 },
    { rule: 'the bar is slender but allowed, and strong enough', test: (v) => { let r; try { r = laceBars(v); } catch { return false; } return r.sl >= 70 && r.sl <= 128 && r.F <= 0.9 * r.Pd && r.F >= 0.15 * r.Pd; } },
  ],

  stem: 'A column is built of two channels. Single lacing of flat bars, bolted to the flanges on two opposite faces, holds them together. The bolt lines are {a} mm apart, and each bar makes an angle of {q}° with the axis of the column. The design strength φP<sub>n</sub> of the column is {P} kN. The bars are {w} mm wide and {t} mm thick, with F<sub>y</sub> = {Fy} MPa and E = 200 GPa. The lacing must resist a shear, square to the axis of the column, of 2% of the design strength of the column.',

  figure: figLacing,
  model: laceBars,
  live: null,

  items: [
    {
      ask: 'Determine the axial force in one lacing bar.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'oneFace', value: (v, r) => r.V / Math.sin((v.q * Math.PI) / 180) },
        { name: 'usedCosine', value: (v, r) => r.V / (2 * Math.cos((v.q * Math.PI) / 180)) },
        { name: 'noAngle', value: (v, r) => r.V / 2 },
        { name: 'multiplied', value: (v, r) => (r.V * Math.sin((v.q * Math.PI) / 180)) / 2 },
        { name: 'fourBars', value: (v, r) => r.V / (4 * Math.sin((v.q * Math.PI) / 180)) },
        { name: 'oldRule', value: (v, r) => (1.25 * r.V) / (2 * Math.sin((v.q * Math.PI) / 180)) },
        { name: 'oneFaceNoAngle', value: (v, r) => r.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'The slenderness L/r of a bar in single lacing may not exceed 140. What is the least thickness of the bars?',
      pick: 'tm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedDistance', value: (v, r) => (v.a * Math.sqrt(12)) / 140 },
        { name: 'mainMember', value: (v, r) => (r.l * Math.sqrt(12)) / 200 },
        { name: 'doubleLacing', value: (v, r) => (0.7 * r.l * Math.sqrt(12)) / 140 },
        { name: 'oneTwenty', value: (v, r) => (r.l * Math.sqrt(12)) / 120 },
        { name: 'fortieth', value: (v, r) => r.l / 60 },
        { name: 'usedCosine', value: (v, r) => (v.a * Math.sqrt(12)) / (140 * Math.cos((v.q * Math.PI) / 180)) },
        { name: 'quarterRadius', value: (v, r) => (4 * r.l) / 140 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.tm) >= 0.03 * r.tm,
    },
    {
      ask: 'Determine the design compressive strength of one lacing bar. Take it as pinned at its bolts (K = 1.0) and loaded at its centroid.',
      pick: 'Pd', unit: 'kN', sig: 3,
      distractors: [
        { name: 'yield', value: (v, r) => (0.9 * v.Fy * v.w * v.t) / 1000 },
        { name: 'noPhi', value: (v, r) => r.Pd / 0.9 },
        { name: 'euler', value: (v, r) => (0.9 * Math.min(r.Fe, 3 * v.Fy) * v.w * v.t) / 1000 },
        { name: 'elastic', value: (v, r) => (0.9 * 0.877 * r.Fe * v.w * v.t) / 1000 },
        { name: 'halfLength', value: (v, r) => (0.9 * 0.658 ** (v.Fy / (4 * r.Fe)) * v.Fy * v.w * v.t) / 1000 },
        { name: 'oldPhi', value: (v, r) => (0.75 * r.Pd) / 0.9 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pd) >= 0.03 * r.Pd,
    },
  ],

  solution: (v, r) => [
    `V = 0.02(${v.P}) = ${g(r.V)} kN, shared by the two faces. The part of the bar force square to the column carries it: 2F sin ${v.q}° = ${g(r.V)}, so F = ${say(r.F)} kN.`,
    `Between its bolts a bar is l = ${v.a}/sin ${v.q}° = ${g(r.l)} mm long. For a flat bar, r = t/√12. l√12/t = 140 gives t = ${g(r.l)}(3.464)/140 = ${say(r.tm)} mm. The bars of ${v.t} mm are thick enough.`,
    `r = ${v.t}/√12 = ${g(r.rad)} mm and l/r = ${g(r.sl)}. F<sub>e</sub> = π²E/(l/r)² = ${g(r.Fe)} MPa. l/r is below 4.71√(E/F<sub>y</sub>) = 134, so F<sub>cr</sub> = 0.658<sup>${g(v.Fy / r.Fe)}</sup>(${v.Fy}) = ${g(r.Fcr)} MPa. φP<sub>n</sub> = 0.90(${g(r.Fcr)})(${v.w})(${v.t})/1000 = ${say(r.Pd)} kN, more than the force of ${g(r.F)} kN.`,
  ],

  refs: ['NSCP 2015, Section 505.6: built-up members'],

  // Hand-solved: 36 kN: 36/(2 x 0.866025) = 20.785; 346.41; 346.41(3.4641)/140 = 8.5714; r = 3.4641, 100: Fe = 197.392; 0.658^1.25638; 720 mm^2.
  reference_instance: { vars: { P: 1800, a: 300, w: 60, t: 12, q: 60, Fy: 248 }, answers: ['20.8', '8.57', '95.0'] },

  status: 'verified',
  bank_version: null,
};
