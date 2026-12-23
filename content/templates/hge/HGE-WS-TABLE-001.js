// HGE-WS-TABLE-001 — well in an unconfined aquifer: permeability, drawdown at the well, reach of the pumping.
// Situation. Original scenario and wording (ROADMAP §3).
import { waterTableWell } from '../../../js/models/waterTableWell.js';
import { figTableWell } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-TABLE-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.sources-yield',
  archetype: 'Well in an unconfined aquifer: permeability, drawdown at the well, reach of the pumping',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 14, max: 28, step: 2, unit: 'm' },
    Q: { min: 10, max: 40, step: 5, unit: 'L/s' },
    r1: { min: 8, max: 14, step: 2, unit: 'm' },
    s1: { min: 2, max: 3.5, step: 0.25, unit: 'm' },
    r2: { min: 30, max: 60, step: 10, unit: 'm' },
    s2: { min: 0.6, max: 1.4, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'at least 4 m of water is left in the well', test: (v) => { let r; try { r = waterTableWell(v); } catch { return false; } return r.hw >= 4; } },
    { rule: 'the pumping reaches 70 to 400 m', test: (v) => { let r; try { r = waterTableWell(v); } catch { return false; } return r.R >= 70 && r.R <= 400; } },
    { rule: 'permeability from 5 to 60 m a day', test: (v) => { let r; try { r = waterTableWell(v); } catch { return false; } return r.K >= 5 && r.K <= 60; } },
  ],

  stem: 'A well 300 mm in diameter goes down to the level impervious bottom of an unconfined aquifer. Before pumping, the water in the aquifer is {H} m deep. After long pumping at a steady {Q} L/s the levels stop falling. The drawdown is then {s1} m in an observation well {r1} m from the center of the pumped well, and {s2} m in another one {r2} m from it. Use the Dupuit equation, also at the face of the well.',

  figure: figTableWell,
  model: waterTableWell,
  live: null,

  items: [
    {
      ask: 'Determine the coefficient of permeability of the aquifer.',
      pick: 'K', unit: 'm/day', sig: 3,
      distractors: [
        { name: 'usedDrawdowns', value: (v, r) => (86.4 * v.Q * Math.log(v.r2 / v.r1)) / (Math.PI * (v.s1 ** 2 - v.s2 ** 2)) },
        { name: 'usedCommonLog', value: (v, r) => r.K / Math.LN10 },
        { name: 'usedTwoPi', value: (v, r) => r.K / 2 },
        { name: 'usedConfinedFormula', value: (v, r) => (86.4 * v.Q * Math.log(v.r2 / v.r1)) / (2 * Math.PI * v.H * (v.s1 - v.s2)) },
      ],
    },
    {
      ask: 'Determine the drawdown at the face of the pumped well.',
      pick: 'sw', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveWaterDepth', value: (v, r) => r.hw },
        { name: 'usedWellDiameter', value: (v, r) => v.H - Math.sqrt(r.h1 ** 2 - r.k * Math.log(v.r1 / 0.3)) },
        { name: 'usedLinearHeads', value: (v, r) => v.s1 + ((v.s1 - v.s2) * Math.log(v.r1 / 0.15)) / Math.log(v.r2 / v.r1) },
        { name: 'leftOutFirstDrawdown', value: (v, r) => r.sw - v.s1 },
      ],
    },
    {
      ask: 'At what distance from the center of the well does the drawdown become zero?',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'extendedStraightLine', value: (v, r) => v.r2 + (v.s2 * (v.r2 - v.r1)) / (v.s1 - v.s2) },
        { name: 'startedFromNearWell', value: (v, r) => (r.R * v.r1) / v.r2 },
        { name: 'usedTwice', value: (v, r) => 2 * v.r2 },
        { name: 'usedLinearHeads', value: (v, r) => v.r2 * Math.exp((v.s2 * Math.log(v.r2 / v.r1)) / (v.s1 - v.s2)) },
        { name: 'addedTheFarWell', value: (v, r) => r.R + v.r2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Water depths: h₁ = ${v.H} − ${v.s1} = ${g(r.h1)} m and h₂ = ${v.H} − ${v.s2} = ${g(r.h2)} m. Q = ${v.Q} L/s = ${g(86.4 * v.Q)} m³/day.`,
    `K = Q ln(r₂/r₁)/[π(h₂² − h₁²)] = ${g(86.4 * v.Q)} ln(${v.r2}/${v.r1})/[π(${g(r.h2)}² − ${g(r.h1)}²)] = ${say(r.K)} m/day.`,
    `Q/(πK) = ${g(r.k)} m². At the face of the well, r = 0.15 m: h<sub>w</sub>² = ${g(r.h1)}² − ${g(r.k)} ln(${v.r1}/0.15) = ${g(r.hw ** 2)}, so h<sub>w</sub> = ${g(r.hw)} m.`,
    `Drawdown at the well: ${v.H} − ${g(r.hw)} = ${say(r.sw)} m. The real water table meets the face of the well higher than this, because Dupuit neglects the vertical flow near the well.`,
    `Where the drawdown is zero, h = ${v.H} m: ln(R/${v.r2}) = (${v.H}² − ${g(r.h2)}²)/${g(r.k)}, so R = ${say(r.R)} m.`,
  ],

  refs: ['Dupuit equation for a well in an unconfined aquifer'],

  // Hand-solved: 64.44 between the squares; K 2160 ln 4/(64.44π) = 14.79; h² 93.78, drawdown 10.32; R = 40e^1.0016 = 108.9.
  reference_instance: { vars: { H: 20, Q: 25, r1: 10, s1: 3, r2: 40, s2: 1.2 }, answers: ['14.8', '10.3', '109'] },

  status: 'verified',
  bank_version: null,
};
