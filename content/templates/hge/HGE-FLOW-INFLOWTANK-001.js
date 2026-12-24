// HGE-FLOW-INFLOWTANK-001 — tank with a steady inflow and a hole: depth that stays, rise at one moment, hole for a wanted depth.
// Situation. Original scenario and wording (ROADMAP §3).
import { inflowTank } from '../../../js/models/inflowTank.js';
import { figInflowTank } from '../../../js/figures/damsAndSpins.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-INFLOWTANK-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.orifices-weirs',
  archetype: 'Tank with a steady inflow and a hole: depth that stays, rise at one moment, hole for a wanted depth',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Q: { min: 6, max: 24, step: 1, unit: 'L/s' },
    d: { min: 50, max: 90, step: 5, unit: 'mm' },
    C: { min: 0.6, max: 0.64, step: 0.02, unit: '' },
    A: { min: 3, max: 12, step: 1, unit: 'm²' },
    h1: { min: 0.5, max: 1.2, step: 0.1, unit: 'm' },
    hm: { min: 1, max: 2, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the steady depth is 1.6 to 4 m and above the others', test: (v) => { let r; try { r = inflowTank(v); } catch { return false; } return r.hs >= 1.6 && r.hs <= 4 && v.h1 <= 0.6 * r.hs && v.hm <= 0.8 * r.hs; } },
  ],

  stem: 'Water runs into an open tank at a steady {Q} L/s. The tank has upright walls and a plan area of {A} m². A sharp-edged hole of {d} mm in its floor lets water out into the air, with a coefficient of discharge of {C}. The tank is empty at the start, and its walls are high enough that it never overflows.',

  figure: figInflowTank,
  model: inflowTank,
  live: null,

  items: [
    {
      ask: 'What depth does the water approach in the end?',
      pick: 'hs', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutCoefficient', value: (v, r) => r.hs * v.C * v.C },
        { name: 'usedOneG', value: (v, r) => 2 * r.hs },
        { name: 'coefficientOnce', value: (v, r) => r.hs * v.C },
        { name: 'usedRadius', value: (v, r) => r.hs / 16 },
        { name: 'gaveVelocity', value: (v, r) => Math.sqrt(19.62 * r.hs) },
        { name: 'usedSquareHole', value: (v, r) => (r.hs * Math.PI * Math.PI) / 16 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.hs) >= 0.03 * r.hs,
    },
    {
      ask: 'How fast is the level rising at the moment when the water is {h1} m deep?',
      pick: 'v1', unit: 'mm/min', sig: 3,
      distractors: [
        { name: 'leftOutOutflow', value: (v, r) => (60 * v.Q) / v.A },
        { name: 'gaveFall', value: (v, r) => (60 * r.Q1) / v.A },
        { name: 'leftOutCoefficient', value: (v, r) => Math.abs((60 * (v.Q - r.Q1 / v.C)) / v.A) },
        { name: 'linear', value: (v, r) => ((60 * v.Q) / v.A) * (1 - v.h1 / r.hs) },
        { name: 'halved', value: (v, r) => r.v1 / 2 },
        { name: 'addedFlows', value: (v, r) => (60 * (v.Q + r.Q1)) / v.A },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v1) >= 0.03 * r.v1,
    },
    {
      ask: 'What diameter of the hole would keep the water at a depth of {hm} m?',
      pick: 'd2', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedSquareRoot', value: (v, r) => v.d * Math.sqrt(r.hs / v.hm) },
        { name: 'proportional', value: (v, r) => (v.d * r.hs) / v.hm },
        { name: 'inverted', value: (v, r) => v.d * (v.hm / r.hs) ** 0.25 },
        { name: 'noChange', value: (v, r) => v.d },
        { name: 'usedCubeRoot', value: (v, r) => v.d * Math.cbrt(r.hs / v.hm) },
        { name: 'leftOutCoefficient', value: (v, r) => r.d2 * Math.sqrt(v.C) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d2) >= 0.02 * r.d2,
    },
  ],

  solution: (v, r) => [
    `The level settles where the outflow equals the inflow: ${v.C}(${g(r.a)})√(2 × 9.81 h) = ${v.Q / 1000}. √(19.62h) = ${g(Math.sqrt(19.62 * r.hs))}, so h = ${say(r.hs)} m.`,
    `At ${v.h1} m the hole lets out ${v.C}(${g(r.a)})√(19.62 × ${v.h1}) = ${g(r.Q1 / 1000)} m³/s = ${g(r.Q1)} L/s. The rest stays: (${v.Q} − ${g(r.Q1)})/${v.A} = ${g(r.v1 / 60)} mm/s = ${say(r.v1)} mm/min.`,
    `For the same flow, d²√h stays the same: d = ${v.d}(${g(r.hs)}/${v.hm})<sup>1/4</sup> = ${say(r.d2)} mm.`,
  ],

  refs: ['Hydraulics: orifice with unsteady head'],

  // Hand-solved: 2.39; 50.8; 66.3.
  reference_instance: { vars: { Q: 12, d: 60, C: 0.62, A: 5, h1: 1, hm: 1.6 }, answers: ['2.39', '50.8', '66.3'] },

  status: 'verified',
  bank_version: null,
};
