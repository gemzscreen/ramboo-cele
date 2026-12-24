// HGE-WS-SALTWELL-001 — fresh water over salt water near a coast: depth of the salt water, rise under a well, largest drawdown.
// Situation. Original scenario and wording (ROADMAP §3).
import { saltWell } from '../../../js/models/saltWell.js';
import { figSaltWell } from '../../../js/figures/domesAndDocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-SALTWELL-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.sources-yield',
  archetype: 'Fresh water over salt water near a coast: depth of the salt water, rise under a well, largest drawdown',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 1, max: 3, step: 0.1, unit: 'm' },
    rs: { min: 1020, max: 1030, step: 5, unit: 'kg/m³' },
    s: { min: 0.2, max: 1, step: 0.05, unit: 'm' },
    b: { min: 10, max: 40, step: 1, unit: 'm' },
    c: { min: 5, max: 15, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the drawdown is a part of the head', test: (v) => v.s >= 0.2 * v.h && v.s <= 0.45 * v.h },
    { rule: 'the well fits', test: (v) => { let r; try { r = saltWell(v); } catch { return false; } return r.sm >= 0.2 * v.h && r.sm <= 0.6 * v.h && Math.abs(r.sm - v.s) >= 0.05 * v.s; } },
  ],

  stem: 'On an island the fresh ground water floats on the salt water that comes in from the sea. At a planned well the water table is {h} m above sea level. Sea water has a density of {rs} kg/m³ and fresh water 1000 kg/m³. Take the salt water as standing still, with a sharp border between the two waters.',

  figure: figSaltWell,
  model: saltWell,
  live: null,

  items: [
    {
      ask: 'How deep below sea level is the border between fresh and salt water?',
      pick: 'z', unit: 'm', sig: 3,
      distractors: [
        { name: 'oneMore', value: (v, r) => (r.k + 1) * v.h },
        { name: 'byDensity', value: (v, r) => (v.rs / 1000) * v.h },
        { name: 'oneLess', value: (v, r) => (r.k - 1) * v.h },
        { name: 'halfHead', value: (v, r) => (r.k * v.h) / 2 },
        { name: 'tenTimes', value: (v, r) => 10 * v.h },
        { name: 'hundredTimes', value: (v, r) => 100 * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.z) >= 0.018 * r.z,
    },
    {
      ask: 'The well is pumped for a long time, and its water level stays {s} m lower than before. How deep below sea level is the border under the well then?',
      pick: 'zw', unit: 'm', sig: 3,
      distractors: [
        { name: 'noChange', value: (v, r) => r.z },
        { name: 'onlyDrop', value: (v, r) => r.z - v.s },
        { name: 'riseOnly', value: (v, r) => r.k * v.s },
        { name: 'wrongWay', value: (v, r) => r.k * (v.h + v.s) },
        { name: 'halfRise', value: (v, r) => r.k * (v.h - v.s / 2) },
        { name: 'twice', value: (v, r) => r.k * (v.h - 2 * v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.zw) >= 0.03 * r.zw,
    },
    {
      ask: 'The bottom of the well is {b} m below sea level. The border must stay at least {c} m below the bottom. What is the largest drawdown allowed?',
      pick: 'sm', unit: 'm', sig: 3,
      distractors: [
        { name: 'noClearance', value: (v, r) => v.h - v.b / r.k },
        { name: 'needOnly', value: (v, r) => (v.b + v.c) / r.k },
        { name: 'clearanceOnly', value: (v, r) => v.c / r.k },
        { name: 'subtracted', value: (v, r) => v.h - (v.b - v.c) / r.k },
        { name: 'fromWaterTable', value: (v, r) => v.h - (v.b + v.c + v.h) / r.k },
        { name: 'halfRest', value: (v, r) => r.sm / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.sm) >= 0.03 * r.sm,
    },
  ],

  solution: (v, r) => [
    `At the border both waters have the same pressure: 1000(z + ${v.h}) = ${v.rs}z. So z = 1000(${v.h})/${v.rs - 1000} = ${g(r.k)}(${v.h}) = ${say(r.z)} m. Each meter of fresh water above the sea stands for about ${Math.round(r.k)} m of fresh water below it.`,
    `The head is now ${v.h} − ${v.s} = ${g(v.h - v.s)} m, so z = ${g(r.k)}(${g(v.h - v.s)}) = ${say(r.zw)} m. The salt water rises ${g(r.k * v.s)} m under the well, much more than the drop of the water level.`,
    `The border must stay ${v.b} + ${v.c} = ${v.b + v.c} m deep. This needs a head of ${v.b + v.c}/${g(r.k)} = ${g((v.b + v.c) / r.k)} m, so the drawdown may be at most ${v.h} − ${g((v.b + v.c) / r.k)} = ${say(r.sm)} m. ${v.s <= r.sm ? 'By this simple rule the drawdown above is allowed. In practice a pumping test is needed, because the salt water can rise suddenly under a well.' : r.zw > v.b ? `The drawdown of ${v.s} m above is too large: the border would be only ${g(r.zw - v.b)} m below the bottom of the well, and salt water could be drawn in.` : `The drawdown of ${v.s} m above is too large: the border would reach the bottom of the well, and the well would become salty.`}`,
  ],

  refs: ['Water supply: fresh water lens near a coast'],

  // Hand-solved: 1.8 m, 1025: 72; 0.5 m: 40(1.3) = 52; 1.8 - 38/40 = 0.85.
  reference_instance: { vars: { h: 1.8, rs: 1025, s: 0.5, b: 28, c: 10 }, answers: ['72.0', '52.0', '0.850'] },

  status: 'verified',
  bank_version: null,
};
