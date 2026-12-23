// HGE-WS-WELL-001 — pumping test in a confined aquifer: permeability, drawdown at the well, radius of influence.
// Situation. Original scenario and wording (ROADMAP §3).
import { confinedWell } from '../../../js/models/confinedWell.js';
import { figConfinedWell } from '../../../js/figures/groundWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-WS-WELL-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.sources-yield',
  archetype: 'Pumping test in a confined aquifer: permeability, drawdown at the well, radius of influence',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 10, max: 30, step: 1, unit: 'L/s' },
    b: { min: 10, max: 24, step: 1, unit: 'm' },
    r1: { min: 10, max: 20, step: 2, unit: 'm' },
    r2: { min: 40, max: 90, step: 10, unit: 'm' },
    s1: { min: 1.8, max: 4, step: 0.1, unit: 'm' },
    s2: { min: 0.6, max: 1.5, step: 0.1, unit: 'm' },
    rw: { min: 0.1, max: 0.25, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'permeability between 5 and 60 m/day', test: (v) => { if (v.s1 <= v.s2) return false; const { K } = confinedWell(v); return K >= 5 && K <= 60; } },
    { rule: 'zero drawdown within 100 and 800 m', test: (v) => { if (v.s1 <= v.s2) return false; const { R } = confinedWell(v); return R >= 100 && R <= 800; } },
    { rule: 'drawdown at the pumped well up to 14 m', test: (v) => { if (v.s1 <= v.s2) return false; return confinedWell(v).sw <= 14; } },
  ],

  stem: 'A water district tests a well that goes through the full depth of a confined aquifer {b} m thick. After long steady pumping at {Q} L/s, the drawdown is {s1} m in an observation well {r1} m away and {s2} m in another {r2} m away. The radius of the pumped well is {rw} m. The aquifer stays full, and losses at the well screen are neglected.',

  figure: figConfinedWell,
  model: confinedWell,
  live: null,

  items: [
    {
      ask: 'Determine the coefficient of permeability of the aquifer.',
      pick: 'K', unit: 'm/day', sig: 3,
      distractors: [
        { name: 'gaveTransmissivity', value: (v, r) => r.T },
        { name: 'usedCommonLogarithm', value: (v, r) => r.K / Math.LN10 },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.K },
        { name: 'usedNearDrawdownOnly', value: (v, r) => (r.K * (v.s1 - v.s2)) / v.s1 },
        { name: 'leftOutPi', value: (v, r) => r.K * Math.PI },
      ],
    },
    {
      ask: 'Determine the drawdown at the face of the pumped well.',
      pick: 'sw', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutNearDrawdown', value: (v, r) => r.sw - v.s1 },
        { name: 'usedDiameterOfTheWell', value: (v, r) => r.sw - ((v.s1 - v.s2) * Math.LN2) / Math.log(v.r2 / v.r1) },
        { name: 'startedFromFarDrawdown', value: (v, r) => r.sw - v.s1 + v.s2 },
        { name: 'usedStraightLine', value: (v, r) => v.s1 + ((v.s1 - v.s2) * v.r1) / (v.r2 - v.r1) },
        { name: 'doubledTheFall', value: (v, r) => 2 * r.sw - v.s1 },
      ],
    },
    {
      ask: 'At what distance from the pumped well does the drawdown become zero?',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedStraightLine', value: (v, r) => v.r2 + (v.s2 * (v.r2 - v.r1)) / (v.s1 - v.s2) },
        { name: 'usedCommonLogarithm', value: (v, r) => v.r2 * 10 ** ((v.s2 * Math.log(v.r2 / v.r1)) / (v.s1 - v.s2)) },
        { name: 'startedFromNearWell', value: (v, r) => (r.R * v.r1) / v.r2 },
        { name: 'usedNearDrawdownFromFarWell', value: (v, r) => v.r2 * Math.exp((v.s1 * Math.log(v.r2 / v.r1)) / (v.s1 - v.s2)) },
        { name: 'addedTheDistances', value: (v, r) => r.R + v.r2 },
      ],
      valid: (x, v) => x > v.r2,
    },
  ],

  solution: (v, r) => [
    `Steady flow to a well in a confined aquifer: Q = 2πKb(s₁ − s₂)/ln(r₂/r₁). Here Q = ${v.Q}(86.4) = ${g(r.Qd)} m³/day. Also Q/(2πKb) = (s₁ − s₂)/ln(r₂/r₁) = ${g(v.s1 - v.s2)}/ln(${v.r2}/${v.r1}) = ${g(r.Qd / (2 * Math.PI * r.T))} m.`,
    `K = ${g(r.Qd)} ln(${v.r2}/${v.r1})/[2π(${v.b})(${v.s1} − ${v.s2})] = ${f(r.K)} m/day.`,
    `From the near well to the pumped well the drawdown grows by [Q/(2πKb)] ln(r₁/r<sub>w</sub>) = ${g(r.Qd / (2 * Math.PI * r.T))} ln(${v.r1}/${v.rw}) = ${g(r.sw - v.s1)} m. Drawdown at the face: ${v.s1} + ${g(r.sw - v.s1)} = ${f(r.sw)} m.`,
    `Drawdown is zero where ${v.s2} = ${g(r.Qd / (2 * Math.PI * r.T))} ln(R/${v.r2}), so R = ${f(r.R)} m.`,
  ],

  refs: ['Thiem equation for steady flow to a well in a confined aquifer'],

  // Hand-solved: K = 1728 ln5/(2π × 15 × 2) = 14.75 m/day; 3 + 1.24267 ln50 = 7.861 m; R = 50 e^(1/1.24267) = 111.8 m.
  reference_instance: { vars: { Q: 20, b: 15, r1: 10, r2: 50, s1: 3, s2: 1, rw: 0.2 }, answers: ['14.8', '7.86', '112'] },

  status: 'verified',
  bank_version: null,
};
