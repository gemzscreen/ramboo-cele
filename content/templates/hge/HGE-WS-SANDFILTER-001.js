// HGE-WS-SANDFILTER-001 — rapid sand filters of a waterworks: area with one filter out of use, washing water, part of the output.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandFilter } from '../../../js/models/sandFilter.js';
import { figFilterRow } from '../../../js/figures/ditchesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-SANDFILTER-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.demand-forecast',
  archetype: 'Rapid sand filters of a waterworks: area with one filter out of use, washing water, part of the output',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 6, max: 36, step: 1, unit: 'million L/day' },
    n: { min: 3, max: 8, step: 1, unit: 'filters' },
    v: { min: 5, max: 8, step: 0.5, unit: 'm/h' },
    w: { min: 30, max: 45, step: 1, unit: 'm/h' },
    t: { min: 6, max: 12, step: 1, unit: 'min' },
  },
  constraints: [
    { rule: 'the filters are 15 to 100 m2', test: (v) => { let r; try { r = sandFilter(v); } catch { return false; } return r.A >= 15 && r.A <= 100; } },
  ],

  stem: 'A waterworks must clean {Q} million liters of water a day at an even rate. It has {n} equal rapid sand filters. The water passes through the sand at {v} m/h, counted over the whole area of a filter. The filters are washed one after another, and while one is out of use, the others must clean the full flow at this speed.',

  figure: figFilterRow,
  model: sandFilter,
  live: null,

  items: [
    {
      ask: 'What area does each filter need?',
      pick: 'A', unit: 'm²', sig: 3,
      distractors: [
        { name: 'allFilters', value: (v, r) => (1000 * v.Q) / (24 * v.v * v.n) },
        { name: 'oneMore', value: (v, r) => (1000 * v.Q) / (24 * v.v * (v.n + 1)) },
        { name: 'together', value: (v, r) => (1000 * v.Q) / (24 * v.v) },
        { name: 'twoOut', value: (v, r) => (1000 * v.Q) / (24 * v.v * Math.max(1, v.n - 2)) },
        { name: 'washingSpeed', value: (v, r) => (1000 * v.Q) / (24 * v.w * (v.n - 1)) },
        { name: 'halfOnly', value: (v, r) => r.A / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'For washing, clean water rises through a filter at {w} m/h for {t} minutes. How much water does one washing take?',
      pick: 'Vw', unit: 'm³', sig: 3,
      distractors: [
        { name: 'filterSpeed', value: (v, r) => (r.A * v.v * v.t) / 60 },
        { name: 'allFilters', value: (v, r) => v.n * r.Vw },
        { name: 'allArea', value: (v, r) => (r.Vw * (v.n - 1)) / v.n },
        { name: 'bothSpeeds', value: (v, r) => (r.A * (v.w - v.v) * v.t) / 60 },
        { name: 'addedSpeeds', value: (v, r) => (r.A * (v.w + v.v) * v.t) / 60 },
        { name: 'halfOnly', value: (v, r) => r.Vw / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vw) >= 0.03 * r.Vw,
    },
    {
      ask: 'Each filter is washed once a day. How much of the {Q} million liters goes into washing?',
      pick: 'p', unit: '%', sig: 3,
      distractors: [
        { name: 'oneFilter', value: (v, r) => r.p / v.n },
        { name: 'oneLess', value: (v, r) => ((v.n - 1) * r.Vw) / (10 * v.Q) },
        { name: 'oneMore', value: (v, r) => ((v.n + 1) * r.Vw) / (10 * v.Q) },
        { name: 'twice', value: (v, r) => 2 * r.p },
        { name: 'halfOnly', value: (v, r) => r.p / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
  ],

  solution: (v, r) => [
    `The flow is ${1000 * v.Q}/24 = ${g((1000 * v.Q) / 24)} m³/h. It needs ${g((1000 * v.Q) / 24)}/${v.v} = ${g((1000 * v.Q) / 24 / v.v)} m² of sand. With one filter out of use, ${v.n - 1} share this area: ${say(r.A)} m² each.`,
    `${g(r.A)}(${v.w})(${v.t}/60) = ${say(r.Vw)} m³. The fast upward flow lifts the sand grains, which rub against each other and lose the dirt.`,
    `${v.n}(${g(r.Vw)}) = ${g(v.n * r.Vw)} m³ a day out of ${1000 * v.Q} m³ is ${say(r.p)}%. The town gets the rest, or the plant must clean that much more.`,
  ],

  refs: ['Water supply engineering: rapid sand filtration'],

  // Hand-solved: 15 000/24/6/4 = 26.04; x 36/6 = 156.25; 781.25/150 = 5.21.
  reference_instance: { vars: { Q: 15, n: 5, v: 6, w: 36, t: 10 }, answers: ['26.0', '156', '5.21'] },

  status: 'verified',
  bank_version: null,
};
