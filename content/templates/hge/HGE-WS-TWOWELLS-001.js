// HGE-WS-TWOWELLS-001 — two wells near each other in one aquifer: drawdown alone, drawdown caused by the other, flow when both run.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoWells } from '../../../js/models/twoWells.js';
import { figTwoWells } from '../../../js/figures/guttersAndGabions.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-TWOWELLS-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.sources-yield',
  archetype: 'Two wells near each other in one aquifer: drawdown alone, drawdown caused by the other, flow when both run',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Q: { min: 8, max: 30, step: 1, unit: 'L/s' },
    k: { min: 15, max: 45, step: 5, unit: 'm/day' },
    b: { min: 8, max: 20, step: 1, unit: 'm' },
    x: { min: 30, max: 150, step: 10, unit: 'm' },
    Ro: { min: 300, max: 500, step: 50, unit: 'm' },
    rw: { min: 100, max: 200, step: 25, unit: 'mm' },
  },
  constraints: [
    { rule: 'the drawdown is 2 to 10 m', test: (v) => { let r; try { r = twoWells(v); } catch { return false; } return r.s1 >= 2 && r.s1 <= 10; } },
  ],

  stem: 'Two equal wells, A and B, stand {x} m apart. Both reach through the same sand layer, which is {b} m thick, lies under clay and is full of water under pressure. The sand has k = {k} m/day. Each well has a radius of {rw} mm, and pumping no longer lowers the water beyond {Ro} m from a well. Leave out the losses in the wells themselves.',

  figure: figTwoWells,
  model: twoWells,
  live: null,

  items: [
    {
      ask: 'Well A is pumped alone at a steady {Q} L/s. How far does the water in it drop?',
      pick: 's1', unit: 'm', sig: 3,
      distractors: [
        { name: 'commonLogs', value: (v, r) => r.s1 / Math.LN10 },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.s1 },
        { name: 'otherWell', value: (v, r) => r.s2 },
        { name: 'toOtherWell', value: (v, r) => r.s1 - r.s2 },
        { name: 'usedDiameter', value: (v, r) => (r.s1 * Math.log((500 * v.Ro) / v.rw)) / Math.log((1000 * v.Ro) / v.rw) * 0.9 },
        { name: 'added', value: (v, r) => r.s1 + r.s2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s1) >= 0.03 * r.s1,
    },
    {
      ask: 'Well B is not pumped meanwhile. How far does the water in it drop?',
      pick: 's2', unit: 'm', sig: 3,
      distractors: [
        { name: 'sameDrop', value: (v, r) => r.s1 },
        { name: 'commonLogs', value: (v, r) => r.s2 / Math.LN10 },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.s2 },
        { name: 'byDistance', value: (v, r) => (r.s1 * v.x) / v.Ro },
        { name: 'difference', value: (v, r) => r.s1 - r.s2 },
        { name: 'halfOnly', value: (v, r) => r.s2 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s2) >= 0.03 * r.s2,
    },
    {
      ask: 'Now both wells run at the same flow, and the water in each may drop only as far as in the first question. What does each well give?',
      pick: 'Qb', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'sameFlow', value: (v, r) => v.Q },
        { name: 'halfEach', value: (v, r) => v.Q / 2 },
        { name: 'subtracted', value: (v, r) => v.Q * (1 - r.s2 / r.s1) },
        { name: 'bothTogether', value: (v, r) => 2 * r.Qb },
        { name: 'rootOfShare', value: (v, r) => v.Q * Math.sqrt(r.Qb / v.Q) },
        { name: 'raised', value: (v, r) => v.Q * (1 + r.s2 / r.s1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Qb) >= 0.02 * r.Qb,
    },
  ],

  solution: (v, r) => [
    `Q = ${v.Q}(86.4) = ${g(86.4 * v.Q)} m³/day. s = Q ln(R/r)/(2πkb) = ${g(86.4 * v.Q)} ln(${v.Ro}/${v.rw / 1000})/[2π(${v.k})(${v.b})] = ${say(r.s1)} m.`,
    `Well B lies ${v.x} m away, still inside the cone of well A: ${g(86.4 * v.Q)} ln(${v.Ro}/${v.x})/[2π(${v.k})(${v.b})] = ${say(r.s2)} m.`,
    `In a layer under pressure the two drawdowns add up, so ${v.Q} L/s from each would lower the water by ${g(r.s1)} + ${g(r.s2)} = ${g(r.s1 + r.s2)} m. For ${g(r.s1)} m the flow must be smaller in the same ratio: ${v.Q}(${g(r.s1)}/${g(r.s1 + r.s2)}) = ${say(r.Qb)} L/s. Two wells give ${g(2 * r.Qb)} L/s together, less than twice one well.`,
  ],

  refs: ['Groundwater: steady flow to wells in a confined aquifer, superposition'],

  // Hand-solved: 5.23; 0.953; 8.46.
  reference_instance: { vars: { Q: 10, k: 20, b: 10, x: 100, Ro: 400, rw: 200 }, answers: ['5.23', '0.953', '8.46'] },

  status: 'verified',
  bank_version: null,
};
