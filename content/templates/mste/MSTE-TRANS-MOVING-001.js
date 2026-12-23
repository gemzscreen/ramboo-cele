// MSTE-TRANS-MOVING-001 — moving-vehicle method: hourly volume in one direction.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { movingObserver } from '../../../js/models/movingObserver.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-MOVING-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-studies-safety',
  archetype: 'Moving-vehicle method: hourly volume in one direction',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 60, max: 180, step: 5, unit: 'vehicles' },
    O: { min: 6, max: 20, step: 1, unit: 'vehicles' },
    P: { min: 1, max: 8, step: 1, unit: 'vehicles' },
    Ta: { min: 2.5, max: 5, step: 0.1, unit: 'min' },
    Tw: { min: 2.5, max: 5, step: 0.1, unit: 'min' },
  },
  constraints: [
    { rule: 'more vehicles overtake than are passed', test: (v) => v.O >= v.P + 4 },
    { rule: 'the volume is 600 to 1800 veh/h, and the stream is faster than the test car', test: (v) => { let r; try { r = movingObserver(v); } catch { return false; } return r.q >= 600 && r.q <= 1800 && r.T >= 0.7 * v.Tw; } },
    { rule: 'the two times differ by at most a quarter', test: (v) => Math.abs(v.Ta - v.Tw) <= 0.25 * v.Tw },
  ],

  stem: 'A test car measures the northbound traffic of a road section. Going south, against that traffic, it takes {Ta} minutes and meets {M} northbound vehicles. Going north, with the traffic, it takes {Tw} minutes. On that run {O} vehicles overtake the test car and it passes {P} vehicles.',

  figure: null,
  model: movingObserver,
  live: null,

  items: [
    {
      ask: 'Determine the northbound volume.',
      pick: 'q', unit: 'veh/h', sig: 3,
      distractors: [
        { name: 'swappedCounts', value: (v, r) => (60 * (v.M - v.O + v.P)) / (v.Ta + v.Tw) },
        { name: 'usedOneTime', value: (v, r) => (60 * v.M) / v.Ta },
        { name: 'countedAll', value: (v, r) => (60 * (v.M + v.O + v.P)) / (v.Ta + v.Tw) },
        { name: 'leftOutMet', value: (v, r) => (60 * (v.O + v.P)) / v.Tw },
        { name: 'usedMeanTime', value: (v, r) => 2 * r.q },
        { name: 'gaveHalf', value: (v, r) => r.q / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `The car leaves the north end, goes south and comes back. This takes ${v.Ta} + ${v.Tw} = ${g(v.Ta + v.Tw)} minutes.`,
    `The northbound vehicles that pass the north end in this time are the ones met plus the ones that overtake, less the ones passed: ${v.M} + ${v.O} − ${v.P} = ${v.M + v.O - v.P}.`,
    `Volume = 60(${v.M + v.O - v.P})/${g(v.Ta + v.Tw)} = ${say(r.q)} veh/h.`,
  ],

  refs: ['Traffic engineering: moving-vehicle (moving-observer) method'],

  // Hand-solved: 124(60)/6.2 = 1200.
  reference_instance: { vars: { M: 120, O: 8, P: 4, Ta: 3, Tw: 3.2 }, answers: ['1200'] },

  status: 'verified',
  bank_version: null,
};
