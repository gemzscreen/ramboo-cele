// MSTE-TRANS-ROUNDABOUT-001 — roundabout with one lane: degree of saturation of an entry.
// Single item. Original scenario and wording (ROADMAP §3).
import { roundabout } from '../../../js/models/roundabout.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-ROUNDABOUT-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.intersections-signals',
  archetype: 'Roundabout with one lane: degree of saturation of an entry',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    vc: { min: 200, max: 900, step: 20, unit: 'veh/h' },
    ve: { min: 200, max: 700, step: 20, unit: 'veh/h' },
  },
  constraints: [
    { rule: 'a saturation of 0.35 to 0.95', test: (v) => { let r; try { r = roundabout(v); } catch { return false; } return r.x >= 0.35 && r.x <= 0.95 && v.vc !== v.ve; } },
  ],

  stem: 'At one entry of a roundabout with a single lane, {ve} vehicles want to enter in an hour. In the circle, {vc} vehicles an hour drive past this entry. The capacity of the entry is c = 1130e<sup>−0.0010v<sub>c</sub></sup> vehicles an hour, where v<sub>c</sub> is the flow in the circle.',

  figure: null,
  model: roundabout,
  live: null,

  items: [
    {
      ask: 'What is the degree of saturation of the entry, the entering flow divided by the capacity?',
      pick: 'x', unit: '', sig: 3,
      distractors: [
        { name: 'noCircle', value: (v, r) => v.ve / 1130 },
        { name: 'straightLine', value: (v, r) => v.ve / (1130 - v.vc) },
        { name: 'ownFlow', value: (v, r) => v.ve / (1130 * Math.exp(-0.001 * v.ve)) },
        { name: 'swapped', value: (v, r) => v.vc / (1130 * Math.exp(-0.001 * v.ve)) },
        { name: 'bothFlows', value: (v, r) => (v.vc + v.ve) / 1130 },
        { name: 'circleShare', value: (v, r) => v.vc / 1130 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `Vehicles can enter only when there is a gap in the circle, and gaps become rare when the flow there grows.`,
    `c = 1130e<sup>−0.0010(${v.vc})</sup> = ${g(r.c)} vehicles an hour.`,
    `x = ${v.ve}/${g(r.c)} = ${say(r.x)}. ${r.x > 0.85 ? 'Above about 0.85 the queues grow quickly, so a second lane should be studied.' : 'It stays below 0.85, where queues start to grow quickly.'}`,
  ],

  refs: ['Transportation engineering: capacity of roundabouts'],

  // Hand-solved: 1130 e^-0.5 = 685.380; 400/685.380 = 0.58362.
  reference_instance: { vars: { vc: 500, ve: 400 }, answers: ['0.584'] },

  status: 'verified',
  bank_version: null,
};
