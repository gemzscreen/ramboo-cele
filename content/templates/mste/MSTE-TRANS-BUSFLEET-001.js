// MSTE-TRANS-BUSFLEET-001 — bus route in the peak hour: number of buses.
// Single item. Original scenario and wording (ROADMAP §3).
import { busFleet } from '../../../js/models/busFleet.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-BUSFLEET-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'Bus route in the peak hour: number of buses',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 500, max: 1500, step: 50, unit: 'passengers' },
    c: { min: 40, max: 70, step: 5, unit: 'places' },
    f: { min: 75, max: 90, step: 5, unit: '%' },
    L: { min: 6, max: 18, step: 1, unit: 'km' },
    v: { min: 14, max: 24, step: 1, unit: 'km/h' },
    t: { min: 5, max: 10, step: 1, unit: 'min' },
  },
  constraints: [
    { rule: '8 to 40 buses, and rounding the departures first gives the same', test: (v) => { let r; try { r = busFleet(v); } catch { return false; } return r.N >= 8 && r.N <= 40 && Math.ceil((Math.ceil(r.q) * r.T) / 60) === r.N && r.N - r.x >= 0.1; } },
  ],

  stem: 'In the peak hour, {P} passengers an hour ride past the busiest point of a bus route in the busier direction. A bus has {c} places and is planned to be {f}% full there. The route is {L} km long from one end to the other. The buses average {v} km/h with all stops, and rest {t} minutes at each end before they go back. Every bus runs the whole route in both directions.',

  figure: null,
  model: busFleet,
  live: null,

  items: [
    {
      ask: 'What is the least number of buses that must be on the route?',
      pick: 'N', unit: 'buses', sig: 3, decimals: 0,
      distractors: [
        { name: 'oneWayOnly', value: (v, r) => Math.ceil(r.x / 2) },
        { name: 'leftOutRest', value: (v, r) => Math.ceil((r.q * 2 * v.L) / v.v) },
        { name: 'usedAllPlaces', value: (v, r) => Math.ceil((r.x * v.f) / 100) },
        { name: 'gaveDepartures', value: (v, r) => Math.ceil(r.q) },
        { name: 'restOnce', value: (v, r) => Math.ceil((r.q * (r.T - v.t)) / 60) },
        { name: 'roundedDown', value: (v, r) => r.N - 1 },
        { name: 'oneMore', value: (v, r) => r.N + 1 },
        { name: 'bothDirections', value: (v, r) => 2 * r.N },
      ],
      valid: (x, v, r) => Number.isInteger(x) && x > 0 && x !== r.N,
    },
  ],

  solution: (v, r) => [
    `Places planned in a bus: ${v.c}(${v.f / 100}) = ${g((v.c * v.f) / 100)}. Departures: ${v.P}/${g((v.c * v.f) / 100)} = ${g(r.q)} an hour.`,
    `Round trip: 2(60 × ${v.L}/${v.v} + ${v.t}) = ${g(r.T)} minutes.`,
    `A bus is back after ${g(r.T)} minutes. By then ${g(r.q)}(${g(r.T)})/60 = ${g(r.x)} buses have left, so ${r.N} buses are needed, without spare buses.`,
  ],

  refs: ['Transportation engineering: transit capacity, fleet size'],

  // Hand-solved: 28.2, so 29.
  reference_instance: { vars: { P: 900, c: 60, f: 85, L: 12, v: 18, t: 8 }, answers: ['29'] },

  status: 'verified',
  bank_version: null,
};
