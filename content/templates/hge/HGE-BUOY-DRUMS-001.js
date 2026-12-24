// HGE-BUOY-DRUMS-001 — work platform on sealed drums: push on one drum, load allowed, share of the drums under water.
// Situation. Original scenario and wording (ROADMAP §3).
import { drumRaft } from '../../../js/models/drumRaft.js';
import { figDrumRaft } from '../../../js/figures/sealsAndCanals.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-DRUMS-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Work platform on sealed drums: push on one drum, load allowed, share of the drums under water',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 6, max: 14, step: 2, unit: 'drums' },
    d: { min: 0.56, max: 0.62, step: 0.01, unit: 'm' },
    l: { min: 0.84, max: 0.94, step: 0.01, unit: 'm' },
    w: { min: 0.16, max: 0.24, step: 0.02, unit: 'kN' },
    D: { min: 2, max: 5, step: 0.25, unit: 'kN' },
    P: { min: 2, max: 10, step: 0.5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the raft floats at a sensible depth', test: (v) => { let r; try { r = drumRaft(v); } catch { return false; } return r.u >= 35 && r.u <= 72 && r.P75 >= 2; } },
  ],

  stem: 'A work platform on a river floats on {n} sealed steel drums in two equal rows, each {d} m in diameter and {l} m long. A drum weighs {w} kN and the wooden deck weighs {D} kN. The deck stays above the water. Take water at 9.81 kN/m³.',

  figure: figDrumRaft,
  model: drumRaft,
  live: null,

  items: [
    {
      ask: 'Determine the buoyant force on one drum when it is fully under water.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedDiameterAsRadius', value: (v, r) => 4 * r.B },
        { name: 'leftOutPi', value: (v, r) => (9.81 * v.d * v.d * v.l) / 4 },
        { name: 'subtractedWeight', value: (v, r) => r.B - v.w },
        { name: 'usedSquare', value: (v, r) => 9.81 * v.d * v.d * v.l },
        { name: 'gaveThreeQuarters', value: (v, r) => 0.75 * r.B },
        { name: 'leftOutLength', value: (v, r) => r.B / v.l },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.05 * Math.abs(r.B),
    },
    {
      ask: 'The drums may be under water with at most 75% of their volume. What is the greatest load that the platform may carry, spread so that it stays level?',
      pick: 'P75', unit: 'kN', sig: 3,
      distractors: [
        { name: 'countedDeckTwice', value: (v, r) => r.P75 - v.D },
        { name: 'usedTwoThirds', value: (v, r) => (2 * v.n * r.B) / 3 - r.own },
        { name: 'usedHalf', value: (v, r) => v.n * r.B / 2 - r.own },
        { name: 'leftOutDeck', value: (v, r) => 0.75 * v.n * r.B - v.n * v.w },
        { name: 'leftOutDrums', value: (v, r) => 0.75 * v.n * r.B - v.D },
        { name: 'usedWholeDrums', value: (v, r) => v.n * r.B - r.own },
        { name: 'leftOutOwnWeight', value: (v, r) => 0.75 * v.n * r.B },
        { name: 'usedOneDrumWeight', value: (v, r) => 0.75 * v.n * r.B - v.D - v.w },
        { name: 'tookShareLast', value: (v, r) => 0.75 * (v.n * r.B - r.own) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P75) >= 0.05 * r.P75,
    },
    {
      ask: 'What percent of the volume of the drums is under water when the load is {P} kN?',
      pick: 'u', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutOwnWeight', value: (v, r) => (100 * v.P) / (v.n * r.B) },
        { name: 'leftOutDrums', value: (v, r) => (100 * (v.P + v.D)) / (v.n * r.B) },
        { name: 'gavePartAbove', value: (v, r) => 100 - r.u },
        { name: 'leftOutDeck', value: (v, r) => (100 * (v.P + v.n * v.w)) / (v.n * r.B) },
        { name: 'dividedByAllowed', value: (v, r) => (75 * v.P) / r.P75 },
        { name: 'usedThreeQuarters', value: (v, r) => r.u / 0.75 },
      ],
      valid: (x, v, r) => x > 3 && x < 100 && Math.abs(x - r.u) >= 0.05 * r.u,
    },
  ],

  solution: (v, r) => [
    `Volume of a drum: (π/4)(${v.d})²(${v.l}) = ${g(r.B / 9.81)} m³. Buoyant force: 9.81(${g(r.B / 9.81)}) = ${say(r.B)} kN.`,
    `At 75% the water carries 0.75(${v.n})(${g(r.B)}) = ${g(0.75 * v.n * r.B)} kN. The platform weighs ${v.n}(${v.w}) + ${v.D} = ${g(r.own)} kN. Load: ${g(0.75 * v.n * r.B)} − ${g(r.own)} = ${say(r.P75)} kN, if it is spread so that the platform stays level.`,
    `With the load the whole weight is ${g(r.own)} + ${v.P} = ${g(r.own + v.P)} kN. All drums under water would carry ${g(v.n * r.B)} kN. Share: ${g(r.own + v.P)}/${g(v.n * r.B)} = ${g(r.u)}%.`,
  ],

  refs: ['Hydrostatics: buoyancy'],

  // Hand-solved: 2.281; 17.106 - 5 = 12.1; 10/22.81 = 43.8%.
  reference_instance: { vars: { n: 10, d: 0.58, l: 0.88, w: 0.2, D: 3, P: 5 }, answers: ['2.28', '12.1', '43.8'] },

  status: 'verified',
  bank_version: null,
};
