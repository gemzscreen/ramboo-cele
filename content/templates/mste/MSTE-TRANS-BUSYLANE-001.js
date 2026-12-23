// MSTE-TRANS-BUSYLANE-001 — freeway lane: density in the busiest quarter hour.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { laneDensity } from '../../../js/models/laneDensity.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-BUSYLANE-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.capacity-los',
  archetype: 'Freeway lane: density in the busiest quarter hour',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 2000, max: 6500, step: 100, unit: 'veh/h' },
    f: { min: 0.86, max: 0.96, step: 0.02, unit: '' },
    N: { min: 2, max: 4, step: 1, unit: 'lanes' },
    p: { min: 5, max: 25, step: 1, unit: '%' },
    e: { min: 1.5, max: 2.5, step: 0.5, unit: 'cars' },
    S: { min: 80, max: 108, step: 2, unit: 'km/h' },
  },
  constraints: [
    { rule: 'the density is 10 to 26 cars per km', test: (v) => { let r; try { r = laneDensity(v); } catch { return false; } return r.D >= 10 && r.D <= 26 && r.v <= 2300; } },
  ],

  stem: 'One direction of an expressway has {N} lanes and carries {V:comma} vehicles in the peak hour. The peak-hour factor is {f}. Trucks and buses make up {p}% of the traffic, and each has a passenger-car equivalent of {e}. The mean speed of the traffic is {S} km/h. Drivers know the road well, so no other adjustment is needed.',

  figure: null,
  model: laneDensity,
  live: null,

  items: [
    {
      ask: 'Determine the demand flow rate, and from it the density of a lane in the busiest 15 minutes, in passenger cars per kilometer.',
      pick: 'D', unit: 'cars/km', sig: 3,
      distractors: [
        { name: 'leftOutPeakHourFactor', value: (v, r) => r.D * v.f },
        { name: 'leftOutTrucks', value: (v, r) => r.D * r.fh },
        { name: 'leftOutBoth', value: (v, r) => r.D * r.fh * v.f },
        { name: 'multipliedByPeakHourFactor', value: (v, r) => r.D * v.f * v.f },
        { name: 'leftOutLanes', value: (v, r) => r.D * v.N },
        { name: 'addedTrucksInFull', value: (v, r) => (v.V * (1 + (v.p * v.e) / 100)) / (v.f * v.N * v.S) },
        { name: 'appliedTruckFactorTwice', value: (v, r) => r.D / r.fh },
      ],
      valid: (x) => x < 90,
    },
  ],

  solution: (v, r) => [
    `Heavy vehicle factor: 1/[1 + ${v.p / 100}(${v.e} − 1)] = ${g(r.fh)}.`,
    `Flow rate of a lane: ${v.V}/[${v.f}(${v.N})(${g(r.fh)})] = ${g(r.v)} passenger cars per hour.`,
    `Density: flow over speed = ${g(r.v)}/${v.S} = ${say(r.D)} passenger cars per kilometer. The level of service of a freeway is read from this number.`,
  ],

  refs: ['Transportation engineering: demand flow rate and density of a basic freeway segment'],

  // Hand-solved: f = 1/1.1; 3600/(0.9 × 2 × 0.90909) = 2200; 2200/88 = 25.0.
  reference_instance: { vars: { V: 3600, f: 0.9, N: 2, p: 10, e: 2, S: 88 }, answers: ['25.0'] },

  status: 'verified',
  bank_version: null,
};
