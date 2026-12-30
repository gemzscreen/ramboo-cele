// PSAD-STEEL-SLOTPIPE-001 — pipe brace with a slotted end: net area, effective net area, design tensile strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { slotPipe } from '../../../js/models/slotPipe.js';
import { figSlotPipe } from '../../../js/figures/propsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-SLOTPIPE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.tension-members',
  archetype: 'Pipe brace with a slotted end: net area, effective net area, design tensile strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 89, max: 168, step: 1, unit: 'mm' },
    t: { min: 5, max: 11, step: 0.5, unit: 'mm' },
    s: { min: 12, max: 22, step: 1, unit: 'mm' },
    L: { min: 90, max: 210, step: 5, unit: 'mm' },
    Fy: { min: 240, max: 240, step: 1, unit: 'MPa' },
    Fu: { min: 415, max: 415, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a common pipe', test: (v) => [89, 114, 141, 168].includes(v.D) },
    { rule: 'the wall fits the pipe', test: (v) => v.t >= 0.045 * v.D && v.t <= 0.075 * v.D },
    { rule: 'the weld is at least as long as the pipe is wide', test: (v) => v.L >= v.D && v.L <= 1.25 * v.D },
    { rule: 'one limit governs clearly', test: (v) => { let r; try { r = slotPipe(v); } catch { return false; } return Math.abs(r.P1 - r.P2) >= 0.015 * r.P; } },
  ],

  stem: 'A brace is a round steel pipe with an outside diameter of {D} mm and a design wall thickness of {t} mm. Each end has a slot {s} mm wide cut through both sides, and a plate passes through it. Four fillet welds, each {L} mm long, join the pipe to the plate. The slot runs a little past the end of the plate, so the section there is reduced. For the steel, F<sub>y</sub> = {Fy} MPa and F<sub>u</sub> = {Fu} MPa. Use NSCP 2015 (LRFD). For a weld length from D to 1.3D, the shear lag factor is U = 1 − x̄/L with x̄ = D/π. The welds and the plate are strong enough.',

  figure: figSlotPipe,
  model: slotPipe,
  live: null,

  items: [
    {
      ask: 'Determine the net area of the pipe at the slot.',
      pick: 'An', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'grossArea', value: (v, r) => r.Ag },
        { name: 'oneCut', value: (v, r) => r.Ag - v.s * v.t },
        { name: 'fourCuts', value: (v, r) => r.Ag - 4 * v.s * v.t },
        { name: 'outsideDiameter', value: (v, r) => Math.PI * v.D * v.t - 2 * v.s * v.t },
        { name: 'insideDiameter', value: (v, r) => Math.PI * (v.D - 2 * v.t) * v.t - 2 * v.s * v.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.An) >= 0.02 * r.An,
    },
    {
      ask: 'Determine the effective net area.',
      pick: 'Ae', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'noShearLag', value: (v, r) => r.An },
        { name: 'ofGross', value: (v, r) => r.U * r.Ag },
        { name: 'halfDiameter', value: (v, r) => (1 - v.D / 2 / v.L) * r.An },
        { name: 'usedRadius', value: (v, r) => (1 - v.D / (2 * Math.PI) / v.L) * r.An },
        { name: 'eightyFive', value: (v, r) => 0.85 * r.An },
        { name: 'lagOnly', value: (v, r) => (1 - r.U) * r.An },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Ae) >= 0.02 * r.Ae,
    },
    {
      ask: 'Determine the design tensile strength of the pipe.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'otherLimit', value: (v, r) => Math.max(r.P1, r.P2) },
        { name: 'ruptureNoLag', value: (v, r) => (0.75 * 415 * r.An) / 1000 },
        { name: 'yieldOnNet', value: (v, r) => (0.9 * 240 * r.An) / 1000 },
        { name: 'nominalYield', value: (v, r) => (240 * r.Ag) / 1000 },
        { name: 'yieldOnEffective', value: (v, r) => (0.9 * 240 * r.Ae) / 1000 },
        { name: 'nominalRupture', value: (v, r) => (415 * r.Ae) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.012 * r.P,
    },
  ],

  solution: (v, r) => [
    `A<sub>g</sub> = πt(D − t) = π(${v.t})(${v.D} − ${v.t}) = ${g(r.Ag)} mm². The slot cuts the wall twice: ${g(r.Ag)} − 2(${v.s})(${v.t}) = ${say(r.An)} mm².`,
    `x̄ = ${v.D}/π = ${g(v.D / Math.PI)} mm and U = 1 − ${g(v.D / Math.PI)}/${v.L} = ${g(r.U)}. A<sub>e</sub> = ${g(r.U)}(${g(r.An)}) = ${say(r.Ae)} mm². The pull must gather at the four welds, so the parts of the wall far from the plate do not work fully.`,
    `Yielding: 0.90(${v.Fy})(${g(r.Ag)})/1000 = ${g(r.P1)} kN. Rupture: 0.75(${v.Fu})(${g(r.Ae)})/1000 = ${g(r.P2)} kN. ${r.P1 < r.P2 ? 'Yielding' : 'Rupture'} governs: ${say(r.P)} kN.${r.P1 < r.P2 ? '' : ' Plates welded over the slot would bring back the lost strength.'}`,
  ],

  refs: ['NSCP 2015, Sections 504.2 and 504.3 (tension members, effective net area)'],

  // Hand-solved: 4412; 3289; 1018.
  reference_instance: { vars: { D: 168, t: 8, s: 16, L: 190, Fy: 240, Fu: 415 }, answers: ['3770', '2710', '842'] },

  status: 'verified',
  bank_version: null,
};
