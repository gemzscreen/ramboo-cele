// MSTE-TRANS-LANE-001 — freeway lane: demand flow rate in passenger cars.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { laneFlow } from '../../../js/models/laneFlow.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-TRANS-LANE-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.capacity-los',
  archetype: 'Freeway lane: demand flow rate in passenger cars',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 2000, max: 5000, step: 100, unit: 'veh/h' },
    phf: { min: 0.85, max: 0.95, step: 0.01, unit: '' },
    N: { min: 2, max: 3, step: 1, unit: 'lanes' },
    pt: { min: 6, max: 20, step: 1, unit: '%' },
    et: { min: 2, max: 3, step: 0.5, unit: 'cars' },
  },
  constraints: [
    { rule: 'flow rate from 1000 to 2300 cars an hour in a lane', test: (v) => { const q = laneFlow(v).vp; return q >= 1000 && q <= 2300; } },
  ],

  stem: 'One direction of a freeway carries {V:comma} vehicles in the peak hour on {N} lanes, with a peak hour factor of {phf}. Trucks make up {pt}% of the vehicles, and one truck counts as {et} passenger cars. The drivers are regular users of the road, so no reduction is needed for them.',

  figure: null,
  model: laneFlow,
  live: null,

  items: [
    {
      ask: 'Determine the demand flow rate for each lane, in passenger cars per hour.',
      pick: 'vp', unit: 'cars/h', sig: 3,
      distractors: [
        { name: 'leftOutPeakHourFactor', value: (v, r) => r.vp * v.phf },
        { name: 'leftOutTrucks', value: (v, r) => r.vp * r.fhv },
        { name: 'leftOutLanes', value: (v, r) => r.vp * v.N },
        { name: 'multipliedByTruckFactor', value: (v, r) => r.vp * r.fhv ** 2 },
        { name: 'gaveVehiclesPerLane', value: (v, r) => v.V / v.N },
      ],
    },
  ],

  solution: (v, r) => [
    `Heavy vehicle factor: 1/[1 + ${p(v.pt / 100)}(${v.et} − 1)] = ${g(r.fhv)}.`,
    `Flow rate: ${c(v.V)}/[${v.phf}(${v.N})(${g(r.fhv)})] = ${say(r.vp)} passenger cars an hour in each lane.`,
  ],

  refs: ['Highway Capacity Manual: v_p = V/(PHF · N · f_HV · f_p), with f_p = 1.0 for regular users'],

  // Hand-solved: 3600/(1.8 × 0.909091) = 2200.
  reference_instance: { vars: { V: 3600, phf: 0.9, N: 2, pt: 10, et: 2 }, answers: ['2200'] },

  status: 'verified',
  bank_version: null,
};
