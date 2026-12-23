// HGE-CONSOL-TANK-001 — oil tank on clay: pressure, settlement of the center, difference to the edge.
// Situation. Original scenario and wording (ROADMAP §3).
import { tankOnClay } from '../../../js/models/tankOnClay.js';
import { figOilTank } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-TANK-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.immediate-secondary',
  archetype: 'Oil tank on clay: pressure, settlement of the center, difference to the edge',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 10, max: 24, step: 1, unit: 'm' },
    h: { min: 6, max: 12, step: 0.5, unit: 'm' },
    sg: { min: 0.8, max: 0.92, step: 0.02, unit: '' },
    E: { min: 12, max: 40, step: 2, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the center settles 20 to 120 mm', test: (v) => { let r; try { r = tankOnClay(v); } catch { return false; } return r.Sc >= 20 && r.Sc <= 120; } },
  ],

  stem: 'A round steel tank {D} m in diameter stands on a deep layer of saturated clay. Its bottom is a thin plate that bends with the ground. The tank is quickly filled with oil to a depth of {h} m. The specific gravity of the oil is {sg}. The clay has an undrained modulus of {E} MPa and a Poisson’s ratio of 0.5. For the immediate settlement use S = qD(1 − μ²)I/E, where I = 1.00 under the center of a flexible circular load and I = 0.64 under its edge. Neglect the weight of the tank.',

  figure: figOilTank,
  model: tankOnClay,
  live: null,

  items: [
    {
      ask: 'Determine the pressure of the oil on the ground.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutSpecificGravity', value: (v, r) => 9.81 * v.h },
        { name: 'leftOutGravity', value: (v, r) => 10 * v.h },
        { name: 'dividedByGravity', value: (v, r) => (9.81 * v.h) / v.sg },
        { name: 'tookMean', value: (v, r) => r.q / 2 },
        { name: 'usedDiameter', value: (v, r) => 9.81 * v.sg * v.D },
      ],
    },
    {
      ask: 'Determine the immediate settlement under the center of the tank.',
      pick: 'Sc', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedRadius', value: (v, r) => r.Sc / 2 },
        { name: 'gaveEdge', value: (v, r) => r.Se },
        { name: 'leftOutPoisson', value: (v, r) => r.Sc / 0.75 },
        { name: 'usedPoissonOnce', value: (v, r) => (r.q * v.D * 0.5) / v.E },
        { name: 'addedPoissonSquare', value: (v, r) => (r.q * v.D * 1.25) / v.E },
      ],
    },
    {
      ask: 'By how much more does the center settle than the edge?',
      pick: 'diff', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveEdge', value: (v, r) => r.Se },
        { name: 'usedRadius', value: (v, r) => r.diff / 2 },
        { name: 'leftOutPoisson', value: (v, r) => r.diff / 0.75 },
        { name: 'tookHalf', value: (v, r) => r.Sc / 2 },
        { name: 'usedStiffRaft', value: (v, r) => 0.21 * r.Sc },
      ],
    },
  ],

  solution: (v, r) => [
    `Pressure: 9.81(${v.sg})(${v.h}) = ${say(r.q)} kPa.`,
    `Center: S = ${g(r.q)}(${v.D})(1 − 0.5²)(1.00)/${1000 * v.E} = ${g(r.Sc / 1000)} m = ${say(r.Sc)} mm.`,
    `Edge: 0.64(${g(r.Sc)}) = ${g(r.Se)} mm.`,
    `Difference: ${g(r.Sc)} − ${g(r.Se)} = ${say(r.diff)} mm. The bottom of the tank sags like a dish.`,
  ],

  refs: ['Immediate settlement of a flexible load on an elastic half-space'],

  // Hand-solved: 9.81(0.86)(8) = 67.49; 67.49(12)(0.75)/15 = 40.50; 0.36(40.50) = 14.58.
  reference_instance: { vars: { D: 12, h: 8, sg: 0.86, E: 15 }, answers: ['67.5', '40.5', '14.6'] },

  status: 'verified',
  bank_version: null,
};
