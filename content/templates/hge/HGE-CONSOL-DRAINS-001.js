// HGE-CONSOL-DRAINS-001 — sand drains in clay: soil served by a drain, consolidation by the drains, consolidation in all.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandDrains } from '../../../js/models/sandDrains.js';
import { figSandDrains } from '../../../js/figures/pumpsAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-DRAINS-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.consolidation-rate',
  archetype: 'Sand drains in clay: soil served by a drain, consolidation by the drains, consolidation in all',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s: { min: 1.6, max: 3.2, step: 0.2, unit: 'm' },
    dw: { min: 0.25, max: 0.4, step: 0.05, unit: 'm' },
    ch: { min: 1, max: 4, step: 0.2, unit: 'm²/year' },
    t: { min: 3, max: 9, step: 1, unit: 'months' },
    Uv: { min: 10, max: 30, step: 2, unit: '%' },
  },
  constraints: [
    { rule: 'the drains reach 35 to 92%', test: (v) => { let r; try { r = sandDrains(v); } catch { return false; } return r.Ur >= 35 && r.Ur <= 92; } },
  ],

  stem: 'To hurry the settlement of a clay layer, sand drains with a diameter d<sub>w</sub> of {dw} m are placed in a triangular pattern, {s} m apart. For flow toward the drains the coefficient of consolidation c<sub>h</sub> of the clay is {ch} m²/year. Each drain serves a cylinder of clay with a diameter d<sub>e</sub> of 1.05 times the spacing. For n = d<sub>e</sub>/d<sub>w</sub>, use F = [n²/(n² − 1)] ln n − (3n² − 1)/(4n²) and U<sub>r</sub> = 1 − e<sup>−8T<sub>r</sub>/F</sup>, with T<sub>r</sub> = c<sub>h</sub>t/d<sub>e</sub>², where t is the time. Leave out smear and the resistance of the drains. A wide fill is placed fast at the start.',

  figure: figSandDrains,
  model: sandDrains,
  live: null,

  items: [
    {
      ask: 'What area of the clay, seen from above, does one drain serve?',
      pick: 'Ae', unit: 'm²', sig: 3,
      distractors: [
        { name: 'usedSquareGrid', value: (v, r) => v.s * v.s },
        { name: 'usedSpacing', value: (v, r) => (Math.PI * v.s * v.s) / 4 },
        { name: 'usedRadius', value: (v, r) => Math.PI * r.de * r.de },
        { name: 'drainOnly', value: (v, r) => (Math.PI * v.dw * v.dw) / 4 },
        { name: 'squareOfDiameter', value: (v, r) => r.de * r.de },
        { name: 'oneTriangle', value: (v, r) => (Math.sqrt(3) * v.s * v.s) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Ae) >= 0.03 * r.Ae,
    },
    {
      ask: 'What degree of consolidation do the drains alone reach in {t} months?',
      pick: 'Ur', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveRest', value: (v, r) => 100 - r.Ur },
        { name: 'usedSpacing', value: (v, r) => 100 * (1 - Math.exp((-8 * v.ch * v.t) / 12 / (v.s * v.s) / Math.log(r.n))) },
        { name: 'leftOutEight', value: (v, r) => 100 * (1 - Math.exp(-r.T / r.F)) },
        { name: 'usedLogOnly', value: (v, r) => 100 * (1 - Math.exp((-8 * r.T) / Math.log(r.n))) },
        { name: 'usedTwo', value: (v, r) => 100 * (1 - Math.exp((-2 * r.T) / r.F)) },
        { name: 'leftOutF', value: (v, r) => 100 * (1 - Math.exp(-8 * r.T)) },
      ],
      valid: (x, v, r) => x > 0 && x < 99.9 && Math.abs(x - r.Ur) >= 2,
    },
    {
      ask: 'Without drains, the flow up and down would reach {Uv}% in this time. What degree of consolidation is reached in all, with the drains?',
      pick: 'U', unit: '%', sig: 3,
      distractors: [
        { name: 'drainsOnly', value: (v, r) => r.Ur },
        { name: 'added', value: (v, r) => r.Ur + v.Uv },
        { name: 'mean', value: (v, r) => (r.Ur + v.Uv) / 2 },
        { name: 'multiplied', value: (v, r) => (r.Ur * v.Uv) / 100 },
        { name: 'gaveRest', value: (v, r) => 100 - r.U },
        { name: 'rootOfSquares', value: (v, r) => Math.hypot(r.Ur, v.Uv) },
      ],
      valid: (x, v, r) => x > 0 && x < 99.9 && Math.abs(x - r.U) >= 1.5,
    },
  ],

  solution: (v, r) => [
    `d<sub>e</sub> = 1.05(${v.s}) = ${g(r.de)} m. Area: π(${g(r.de)})²/4 = ${say(r.Ae)} m².`,
    `n = ${g(r.de)}/${v.dw} = ${g(r.n)} and F = ${g(r.F)}. T<sub>r</sub> = ${v.ch}(${v.t}/12)/${g(r.de)}² = ${g(r.T)}. U<sub>r</sub> = 1 − e<sup>−8(${g(r.T)})/${g(r.F)}</sup> = ${say(r.Ur)}%.`,
    `The part that is left is the product of the two parts that are left: (1 − ${g(r.Ur / 100)})(1 − ${v.Uv / 100}) = ${g(1 - r.U / 100)}. U = ${say(r.U)}%. The water travels at most about ${g((r.de - v.dw) / 2)} m sideways to a drain, instead of the whole way up or down through the clay.`,
  ],

  refs: ['Consolidation: sand drains, Barron equal strain solution', 'Carrillo: combined flow'],

  // Hand-solved: 3.46; 76.8; 81.4.
  reference_instance: { vars: { s: 2, dw: 0.3, ch: 2, t: 6, Uv: 20 }, answers: ['3.46', '76.8', '81.4'] },

  status: 'verified',
  bank_version: null,
};
