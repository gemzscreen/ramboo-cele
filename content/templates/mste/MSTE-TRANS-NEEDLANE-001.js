// MSTE-TRANS-NEEDLANE-001 — number of lanes for the design hour of an expressway.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { lanesNeeded } from '../../../js/models/lanesNeeded.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-NEEDLANE-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.capacity-los',
  archetype: 'Number of lanes for the design hour of an expressway',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 40000, max: 130000, step: 2000, unit: 'vehicles' },
    K: { min: 8, max: 12, step: 0.5, unit: '%' },
    D: { min: 52, max: 65, step: 1, unit: '%' },
    p: { min: 0.88, max: 0.96, step: 0.01, unit: '' },
    h: { min: 4, max: 16, step: 1, unit: '%' },
    c: { min: 1300, max: 1800, step: 50, unit: 'cars/h' },
  },
  constraints: [
    { rule: '2 to 5 lanes, not near a whole number', test: (v) => { let r; try { r = lanesNeeded(v); } catch { return false; } return r.N >= 2 && r.N <= 5 && Math.abs(r.x - Math.round(r.x)) >= 0.05; } },
    { rule: 'the two factors change the answer', test: (v) => { let r; try { r = lanesNeeded(v); } catch { return false; } return Math.ceil(r.V / v.c) !== r.N; } },
  ],

  stem: 'An expressway is expected to carry {Q:comma} vehicles a day in both directions together. The design hour has {K}% of the daily traffic, and {D}% of it goes in the heavier direction. The peak-hour factor is {p}. Heavy vehicles are {h}% of the traffic, and each counts as 2 passenger cars. To keep the wanted level of service, a lane may carry {c:comma} passenger cars an hour.',

  figure: null,
  model: lanesNeeded,
  live: null,

  items: [
    {
      ask: 'How many lanes are needed in each direction?',
      pick: 'N', unit: 'lanes', sig: 3, decimals: 0,
      distractors: [
        { name: 'roundedDown', value: (v, r) => r.N - 1 },
        { name: 'usedBothDirections', value: (v, r) => Math.ceil(((r.v / v.c) * 100) / v.D) },
        { name: 'addedOneLane', value: (v, r) => r.N + 1 },
        { name: 'dividedByTwoDirectionsAgain', value: (v, r) => Math.ceil(r.x / 2) },
        { name: 'addedTwoLanes', value: (v, r) => r.N + 2 },
        { name: 'leftOutBothFactors', value: (v, r) => Math.ceil(r.V / v.c) },
      ],
      valid: (x) => x >= 1,
    },
  ],

  solution: (v, r) => [
    `Design hour, heavier direction: ${g(v.Q)}(${v.K / 100})(${v.D / 100}) = ${g(r.V)} vehicles an hour.`,
    `Heavy vehicle factor: 1/(1 + ${v.h / 100}(2 − 1)) = ${g(r.fhv)}.`,
    `Rate in the busiest 15 minutes: ${g(r.V)}/[${v.p}(${g(r.fhv)})] = ${g(r.v)} passenger cars an hour.`,
    `Lanes: ${g(r.v)}/${v.c} = ${g(r.x)}, so use ${r.N} in each direction.`,
  ],

  refs: ['Transportation engineering: directional design hour volume, highway capacity method'],

  // Hand-solved: 60,000(0.10)(0.60) = 3600; 3600(1.1)/0.9 = 4400; 4400/1400 = 3.14: 4 lanes.
  reference_instance: { vars: { Q: 60000, K: 10, D: 60, p: 0.9, h: 10, c: 1400 }, answers: ['4'] },

  status: 'verified',
  bank_version: null,
};
