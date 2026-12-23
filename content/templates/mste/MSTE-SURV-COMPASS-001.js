// MSTE-SURV-COMPASS-001 — compass rule: correction of the departure of one side.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { compassRule } from '../../../js/models/compassRule.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-COMPASS-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.angles-traverse',
  archetype: 'Compass rule: correction of the departure of one side',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 700, max: 1800, step: 20, unit: 'm' },
    S: { min: 120, max: 380, step: 5, unit: 'm' },
    q: { min: 15, max: 75, step: 1, unit: '°' },
    e: { min: 0.12, max: 0.5, step: 0.02, unit: 'm' },
  },
  constraints: [
    { rule: 'the error is at most 1/3000 of the perimeter', test: (v) => 3000 * v.e <= v.P },
    { rule: 'the side is not one fifth of the perimeter', test: (v) => Math.abs(v.S / v.P - 0.2) >= 0.02 && v.S <= 0.35 * v.P && v.S >= 0.1 * v.P },
  ],

  stem: 'A closed traverse with five sides has a perimeter of {P} m. Its departures add up to {e} m toward the east, where they should add up to zero. One side is {S} m long and has a bearing of N {q}° E. The traverse is balanced with the compass rule.',

  figure: null,
  model: compassRule,
  live: null,

  items: [
    {
      ask: 'By how much is the departure of this side reduced?',
      pick: 'mm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'sharedEqually', value: (v, r) => (1000 * v.e) / 5 },
        { name: 'usedLatitude', value: (v, r) => r.mm * Math.cos((v.q * Math.PI) / 180) },
        { name: 'usedDeparture', value: (v, r) => r.mm * Math.sin((v.q * Math.PI) / 180) },
        { name: 'gaveWholeError', value: (v, r) => 1000 * v.e },
        { name: 'usedOtherSides', value: (v, r) => 1000 * v.e - r.mm },
        { name: 'usedFourSides', value: (v, r) => (1000 * v.e) / 4 },
        { name: 'leftOutOwnLength', value: (v, r) => (r.mm * v.P) / (v.P - v.S) },
      ],
    },
  ],

  solution: (v, r) => [
    `The compass rule shares the error in proportion to the lengths of the sides, not to their departures.`,
    `Correction: ${v.e}(${v.S})/${v.P} = ${g(-r.corr)} m = ${say(r.mm)} mm. The sum is too far east, so an east departure becomes smaller.`,
    `The departure of the side was ${v.S} sin ${v.q}° = ${g(r.dep)} m. Balanced, it is ${(r.adj).toFixed(3)} m.`,
  ],

  refs: ['Surveying: balancing a traverse by the compass (Bowditch) rule'],

  // Hand-solved: 0.24(250)/1000 = 0.060 m.
  reference_instance: { vars: { P: 1000, S: 250, q: 30, e: 0.24 }, answers: ['60.0'] },

  status: 'verified',
  bank_version: null,
};
