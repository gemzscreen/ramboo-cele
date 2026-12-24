// HGE-CONSOL-STONECOL-001 — stone columns in soft clay: share of the area, load on a column, settlement.
// Situation. Original scenario and wording (ROADMAP §3).
import { stoneColumns } from '../../../js/models/stoneColumns.js';
import { figStoneColumns } from '../../../js/figures/domesAndDocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-STONECOL-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.primary-consolidation',
  archetype: 'Stone columns in soft clay: share of the area, load on a column, settlement',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 0.7, max: 1.2, step: 0.1, unit: 'm' },
    s: { min: 1.6, max: 2.8, step: 0.1, unit: 'm' },
    n: { min: 3, max: 5, step: 0.5, unit: '' },
    q: { min: 60, max: 140, step: 5, unit: 'kPa' },
    S0: { min: 150, max: 500, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'a common share of the area', test: (v) => { let r; try { r = stoneColumns(v); } catch { return false; } return r.as >= 0.1 && r.as <= 0.3; } },
    { rule: 'the settlement fits the load', test: (v) => v.S0 >= 2 * v.q && v.S0 <= 4.5 * v.q },
  ],

  stem: 'A wide road fill will load a layer of soft clay with {q} kPa. Without treatment the clay would settle {S0} mm. Columns of crushed stone {D} m in diameter are built through the whole layer, in a pattern of equal triangles with {s} m between the centers. The columns are stiffer than the clay: the vertical stress on a column is {n} times the stress on the clay around it. The columns and the clay settle by the same amount, and this settlement is proportional to the stress that the fill puts on the clay.',

  figure: figStoneColumns,
  model: stoneColumns,
  live: null,

  items: [
    {
      ask: 'What share of the area do the columns take?',
      pick: 'pc', unit: '%', sig: 3,
      distractors: [
        { name: 'square', value: (v, r) => (100 * r.Ac) / (v.s * v.s) },
        { name: 'oneTriangle', value: (v, r) => (200 * r.Ac) / r.cell },
        { name: 'diameterRatio', value: (v, r) => (100 * v.D) / v.s },
        { name: 'squareOfRatio', value: (v, r) => (100 * v.D * v.D) / (v.s * v.s) },
        { name: 'perClay', value: (v, r) => (100 * r.Ac) / (r.cell - r.Ac) },
        { name: 'halfColumn', value: (v, r) => (50 * r.Ac) / r.cell },
        { name: 'circleCell', value: (v, r) => (400 * r.Ac) / (Math.PI * v.s * v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.pc) >= 0.03 * r.pc,
    },
    {
      ask: 'How much of the load of the fill does each column carry?',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fillStress', value: (v, r) => v.q * r.Ac },
        { name: 'clayStress', value: (v, r) => r.sc * r.Ac },
        { name: 'fullRatio', value: (v, r) => v.n * v.q * r.Ac },
        { name: 'wholeCell', value: (v, r) => v.q * r.cell },
        { name: 'ratioNotReduced', value: (v, r) => (v.n * v.q * r.Ac) / (1 + v.n * r.as) },
        { name: 'perArea', value: (v, r) => r.sk },
        { name: 'halfOfCell', value: (v, r) => (v.q * r.cell) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'How much does the fill settle with the columns in place?',
      pick: 'S', unit: 'mm', sig: 3,
      distractors: [
        { name: 'clayShare', value: (v, r) => v.S0 * (1 - r.as) },
        { name: 'byRatio', value: (v, r) => v.S0 / v.n },
        { name: 'wholeRatio', value: (v, r) => v.S0 / (1 + v.n * r.as) },
        { name: 'reduction', value: (v, r) => v.S0 - r.S },
        { name: 'stressOnColumn', value: (v, r) => (v.S0 * (1 + r.as)) / r.m },
        { name: 'noColumns', value: (v, r) => v.S0 },
        { name: 'squarePattern', value: (v, r) => v.S0 / (1 + (v.n - 1) * (r.Ac / (v.s * v.s))) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.02 * r.S,
    },
  ],

  solution: (v, r) => [
    `Each column belongs to a cell of (√3/2)s² = 0.866(${v.s})² = ${g(r.cell)} m². The column covers πD²/4 = ${g(r.Ac)} m². The share is ${g(r.Ac)}/${g(r.cell)} = ${say(r.pc)}%.`,
    `The load of one cell is shared: q = σ<sub>c</sub>(1 − a) + nσ<sub>c</sub>a, so σ<sub>c</sub> = q/[1 + (n − 1)a] = ${v.q}/[1 + ${g(v.n - 1)}(${g(r.as)})] = ${g(r.sc)} kPa on the clay and ${v.n}(${g(r.sc)}) = ${g(r.sk)} kPa on the column. P = ${g(r.sk)}(${g(r.Ac)}) = ${say(r.P)} kN.`,
    `The stress on the clay falls from ${v.q} to ${g(r.sc)} kPa, so S = ${v.S0}(${g(r.sc)}/${v.q}) = ${say(r.S)} mm. The columns also work as drains, so this settlement comes sooner.`,
  ],

  refs: ['Ground improvement: stone columns, equal settlement'],

  // Hand-solved: 0.8 at 1.8 m: 0.502655/2.805922 = 0.179141; 1 + 3(0.179141) = 1.537422; 65.0439 on the clay, 260.176 on the stone.
  reference_instance: { vars: { D: 0.8, s: 1.8, n: 4, q: 100, S0: 300 }, answers: ['17.9', '131', '195'] },

  status: 'verified',
  bank_version: null,
};
