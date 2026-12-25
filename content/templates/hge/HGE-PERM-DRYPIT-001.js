// HGE-PERM-DRYPIT-001 — pit kept dry by a ring of wells: equal circle, flow to pump, water table below a house.
// Situation. Original scenario and wording (ROADMAP §3).
import { dryPit } from '../../../js/models/dryPit.js';
import { figDryPit } from '../../../js/figures/whirlsAndWells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-DRYPIT-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Pit kept dry by a ring of wells: equal circle, flow to pump, water table below a house',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 20, max: 60, step: 2, unit: 'm' },
    B: { min: 14, max: 44, step: 2, unit: 'm' },
    K: { min: 5, max: 40, step: 1, unit: 'm/day' },
    H: { min: 8, max: 16, step: 0.5, unit: 'm' },
    h: { min: 2, max: 11, step: 0.5, unit: 'm' },
    R: { min: 150, max: 400, step: 10, unit: 'm' },
    x: { min: 40, max: 130, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'a common pit', test: (v) => v.B <= v.L && v.L <= 1.8 * v.B },
    { rule: 'the water goes down by a third or more', test: (v) => v.h >= 0.25 * v.H && v.h <= 0.67 * v.H },
    { rule: 'the house stands well outside the pit', test: (v) => v.x >= 0.5 * v.L + 12 && v.x <= 0.55 * v.R },
    { rule: 'the pit is small beside the area that is drawn down', test: (v) => { let r; try { r = dryPit(v); } catch { return false; } return v.R >= 6 * r.r; } },
  ],

  stem: 'A pit {L} m by {B} m is dug in sand. Wells all around it lower the water table so that the work stays dry. The sand has a permeability of {K} m/day and lies on level clay. Before pumping, the water stands {H} m above the clay. The wells must keep it at {h} m above the clay at the edge of the pit. Pumping has no effect farther than {R} m from the center. Treat the ring of wells as one large round well with the same area as the pit.',

  figure: figDryPit,
  model: dryPit,
  live: null,

  items: [
    {
      ask: 'What is the radius of this large well?',
      pick: 'r', unit: 'm', sig: 3,
      distractors: [
        { name: 'diameter', value: (v, r) => 2 * r.r },
        { name: 'meanSide', value: (v, r) => (v.L + v.B) / 4 },
        { name: 'halfDiagonal', value: (v, r) => Math.hypot(v.L, v.B) / 2 },
        { name: 'perimeter', value: (v, r) => (v.L + v.B) / Math.PI },
        { name: 'halfRoot', value: (v, r) => Math.sqrt(v.L * v.B) / 2 },
        { name: 'rootOfArea', value: (v, r) => Math.sqrt(v.L * v.B) },
        { name: 'halfLength', value: (v, r) => v.L / 2 },
        { name: 'halfWidth', value: (v, r) => v.B / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.r) >= 0.03 * r.r,
    },
    {
      ask: 'How much water must the wells pump in all, once the flow is steady?',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'confined', value: (v, r) => r.Q * (2 * v.H) / (v.H + v.h) },
        { name: 'squareOfDrop', value: (v, r) => (r.Q * (v.H - v.h)) / (v.H + v.h) },
        { name: 'commonLogarithm', value: (v, r) => r.Q * Math.LN10 },
        { name: 'halfLength', value: (v, r) => (r.Q * Math.log(v.R / r.r)) / Math.log((2 * v.R) / v.L) },
        { name: 'noPi', value: (v, r) => r.Q / Math.PI },
        { name: 'twoPi', value: (v, r) => 2 * r.Q },
        { name: 'meanSide', value: (v, r) => (r.Q * Math.log(v.R / r.r)) / Math.log(v.R / Math.hypot(v.L, v.B)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'A house stands {x} m from the center of the pit. By how much does the water table drop under the house?',
      pick: 's', unit: 'm', sig: 3,
      distractors: [
        { name: 'waterLeft', value: (v, r) => v.H - r.s },
        { name: 'straightLine', value: (v, r) => ((v.H - v.h) * (v.R - v.x)) / (v.R - r.r) },
        { name: 'confined', value: (v, r) => ((v.H - v.h) * Math.log(v.R / v.x)) / Math.log(v.R / r.r) },
        { name: 'atThePit', value: (v, r) => v.H - v.h },
        { name: 'inverseDistance', value: (v, r) => ((v.H - v.h) * r.r) / v.x },
        { name: 'half', value: (v, r) => r.s / 2 },
        { name: 'double', value: (v, r) => 2 * r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `πr² = ${v.L}(${v.B}) = ${v.L * v.B} m², so r = √(${v.L * v.B}/π) = ${say(r.r)} m.`,
    `The flow has a free surface: Q = πK(H² − h²)/ln(R/r) = π(${v.K})(${g(v.H)}² − ${g(v.h)}²)/ln(${v.R}/${g(r.r)}) = ${g(86.4 * r.Q)} m³/day. Divide by 86.4 to get ${say(r.Q)} L/s.`,
    `The same flow crosses each circle: H² − y² = (H² − h²)ln(R/x)/ln(R/r) = ${g(v.H * v.H - v.h * v.h)}(${g(Math.log(v.R / v.x))})/${g(Math.log(v.R / r.r))} = ${g(v.H * v.H - r.y * r.y)}. So y = √(${g(v.H * v.H)} − ${g(v.H * v.H - r.y * r.y)}) = ${g(r.y)} m, and the water table is ${g(v.H)} − ${g(r.y)} = ${say(r.s)} m lower. The effective stress below the house grows, so it may settle.`,
  ],

  refs: ['Seepage: lowering the water table with wells'],

  // Hand-solved: 1200/pi = 381.9719, r = 19.54410; ln(300/19.54410) = 2.731094; 20 pi(108)/2.731094 = 2484.67 m3/day; ln 3.75 = 1.321756; 108(1.321756)/2.731094 = 52.26834; root of 91.73166 = 9.577665.
  reference_instance: { vars: { L: 40, B: 30, K: 20, H: 12, h: 6, R: 300, x: 80 }, answers: ['19.5', '28.8', '2.42'] },

  status: 'verified',
  bank_version: null,
};
