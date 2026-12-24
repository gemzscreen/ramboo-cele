// HGE-PERM-WETFRONT-001 — rain that soaks into dry ground: water taken up, rate, time until the wet front reaches a depth.
// Situation. Original scenario and wording (ROADMAP §3).
import { wetFront } from '../../../js/models/wetFront.js';
import { figWetFront } from '../../../js/figures/domesAndDocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-WETFRONT-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Rain that soaks into dry ground: water taken up, rate, time until the wet front reaches a depth',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    K: { min: 3, max: 12, step: 0.5, unit: 'mm/h' },
    p: { min: 100, max: 300, step: 10, unit: 'mm' },
    d: { min: 0.18, max: 0.36, step: 0.01, unit: '' },
    L: { min: 200, max: 800, step: 20, unit: 'mm' },
  },
  constraints: [
    { rule: 'the front is past the first part', test: (v) => v.L >= 1.2 * v.p && v.L <= 4 * v.p },
    { rule: 'the time fits a long rain', test: (v) => { let r; try { r = wetFront(v); } catch { return false; } return r.t >= 2 && r.t <= 30; } },
  ],

  stem: 'In a long, heavy rain, water covers the ground from the start and soaks into a dry silt loam. A sharp wet front moves down. Above it the soil is full of water with a permeability of {K} mm/h, and below it the soil is still dry. The dry soil sucks the water down with a suction head of {p} mm at the front. The sheet of water on the ground is so thin that its depth can be left out. When the front passes, the water content of the soil rises by {d} of its total volume.',

  figure: figWetFront,
  model: wetFront,
  live: null,

  items: [
    {
      ask: 'How much water has entered the ground, as a depth of water, when the front is {L} mm deep?',
      pick: 'F', unit: 'mm', sig: 3,
      distractors: [
        { name: 'wholeDepth', value: (v, r) => v.L },
        { name: 'dryPart', value: (v, r) => (1 - v.d) * v.L },
        { name: 'suctionToo', value: (v, r) => v.d * (v.L + v.p) },
        { name: 'suctionOnly', value: (v, r) => v.d * v.p },
        { name: 'perSolid', value: (v, r) => (v.d * v.L) / (1 - v.d) },
        { name: 'difference', value: (v, r) => v.d * (v.L - v.p) },
        { name: 'half', value: (v, r) => (v.d * v.L) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'At what rate does water enter the ground at that moment?',
      pick: 'f', unit: 'mm/h', sig: 3,
      distractors: [
        { name: 'gravityOnly', value: (v, r) => v.K },
        { name: 'suctionOnly', value: (v, r) => (v.K * v.p) / v.L },
        { name: 'swapped', value: (v, r) => (v.K * (v.p + v.L)) / v.p },
        { name: 'withPores', value: (v, r) => (v.d * v.K * (v.p + v.L)) / v.L },
        { name: 'speedOfFront', value: (v, r) => r.f / v.d },
        { name: 'twice', value: (v, r) => 2 * v.K },
        { name: 'suctionAgainst', value: (v, r) => (v.K * (v.L - v.p)) / v.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'How long did the front need to come this far?',
      pick: 't', unit: 'h', sig: 3,
      distractors: [
        { name: 'gravityOnly', value: (v, r) => r.F / v.K },
        { name: 'lastRate', value: (v, r) => r.F / r.f },
        { name: 'poresTwice', value: (v, r) => r.t * v.d },
        { name: 'bothRates', value: (v, r) => r.F / (v.K + r.f) },
        { name: 'halfDepth', value: (v, r) => r.F / 2 / v.K },
        { name: 'suctionOnly', value: (v, r) => (v.d * v.L * v.L) / (2 * v.K * v.p) },
        { name: 'noLogTerm', value: (v, r) => (v.d * (v.L - v.p)) / v.K },
        { name: 'averageRate', value: (v, r) => (2 * r.F) / (v.K + r.f) },
        { name: 'logTen', value: (v, r) => (v.d * (v.L - v.p * Math.log10(1 + v.L / v.p))) / v.K },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `The front has passed ${v.L} mm of soil, and ${v.d} of this volume took up water: F = ${v.d}(${v.L}) = ${say(r.F)} mm.`,
    `From the ground to the front the head falls by the depth and the suction, ${v.L} + ${v.p} = ${v.L + v.p} mm, over a path of ${v.L} mm. Darcy: f = ${v.K}(${v.L + v.p})/${v.L} = ${say(r.f)} mm/h. At first the rate is much higher. After a long time it comes down to K.`,
    `The front moves at dL/dt = K(p + L)/(nL), where n is the part of the volume that fills and p is the suction head. Adding up the time from 0 to L gives t = (n/K)[L − p ln(1 + L/p)] = (${v.d}/${v.K})[${v.L} − ${v.p} ln(${g(1 + v.L / v.p)})] = ${say(r.t)} h. Rain that falls faster than the ground can take runs off.`,
  ],

  refs: ['Flow through soil: infiltration with a sharp wetting front (Green and Ampt)'],

  // Hand-solved: 8 mm/h, 150 mm, 0.25, 460 mm: 115; 8(610)/460 = 10.609; 0.25(460 - 150 ln 4.06667)/8 = 7.7995.
  reference_instance: { vars: { K: 8, p: 150, d: 0.25, L: 460 }, answers: ['115', '10.6', '7.80'] },

  status: 'verified',
  bank_version: null,
};
