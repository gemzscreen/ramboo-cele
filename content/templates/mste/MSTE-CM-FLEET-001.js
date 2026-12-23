// MSTE-CM-FLEET-001 — number of trucks that keep an excavator busy.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { truckFleet } from '../../../js/models/truckFleet.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CM-FLEET-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Number of trucks that keep an excavator busy',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    k: { min: 4, max: 8, step: 1, unit: 'buckets' },
    c: { min: 20, max: 40, step: 1, unit: 's' },
    T: { min: 12, max: 40, step: 1, unit: 'min' },
  },
  constraints: [
    { rule: 'the exact number is not close to a whole number', test: (v) => { const x = truckFleet(v).exact % 1; return x >= 0.15 && x <= 0.85; } },
    { rule: '5 to 15 trucks', test: (v) => { const x = truckFleet(v).count; return x >= 5 && x <= 15; } },
  ],

  stem: 'An excavator fills a dump truck with {k} buckets, and each bucket takes {c} seconds. After it is filled, a truck needs {T} minutes to haul, dump, return and move into place. Loading starts as soon as a truck is in place.',

  figure: null,
  model: truckFleet,
  live: null,

  items: [
    {
      ask: 'Determine the least number of trucks that keeps the excavator from waiting.',
      pick: 'count', unit: 'trucks', sig: 3, decimals: 0,
      distractors: [
        { name: 'leftOutLoadingTime', value: (v, r) => Math.ceil(v.T / r.load - 1e-9) },
        { name: 'countedTwoLoadings', value: (v, r) => r.count + 1 },
        { name: 'leftOutOneBucket', value: (v, r) => Math.ceil((v.T * 60) / ((v.k - 1) * v.c) + 1 - 1e-9) },
        { name: 'roundedDownWithoutLoading', value: (v, r) => Math.floor(v.T / r.load) },
        { name: 'addedTwoSpare', value: (v, r) => r.count + 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Loading time: ${v.k}(${v.c}) = ${v.k * v.c} s = ${g(r.load)} min.`,
    `Full cycle of a truck: ${g(r.load)} + ${v.T} = ${g(r.cycle)} min.`,
    `Trucks: ${g(r.cycle)}/${g(r.load)} = ${g(r.exact)}. Use ${r.count} trucks. With one less, the excavator waits in every cycle.`,
  ],

  refs: ['Balanced fleet: trucks = truck cycle time/loading time'],

  // Hand-solved: 6(25)/60 = 2.5; 18.5/2.5 = 7.4, 8 trucks.
  reference_instance: { vars: { k: 6, c: 25, T: 16 }, answers: ['8'] },

  status: 'verified',
  bank_version: null,
};
