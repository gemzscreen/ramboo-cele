// HGE-REL-SPILL-001 — open tank that spills when the truck speeds up: largest acceleration, depth at the front, water lost.
// Situation. Original scenario and wording (ROADMAP §3).
import { spillTank } from '../../../js/models/spillTank.js';
import { figSpillTank } from '../../../js/figures/damsAndSpins.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-REL-SPILL-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.linear-acceleration',
  archetype: 'Open tank that spills when the truck speeds up: largest acceleration, depth at the front, water lost',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 2, max: 5, step: 0.25, unit: 'm' },
    b: { min: 1, max: 2.4, step: 0.2, unit: 'm' },
    H: { min: 1, max: 2, step: 0.1, unit: 'm' },
    d: { min: 0.7, max: 1.8, step: 0.1, unit: 'm' },
    a: { min: 1.5, max: 4, step: 0.25, unit: 'm/s²' },
  },
  constraints: [
    { rule: '5 to 30% of the water is lost', test: (v) => { let r; try { r = spillTank(v); } catch { return false; } return r.V / (v.b * v.L * v.d) >= 0.05 && r.V / (v.b * v.L * v.d) <= 0.3 && r.f >= 0.15; } },
  ],

  stem: 'An open tank on a truck is {L} m long in the direction of travel, {b} m wide and {H} m high. With the truck at rest the water is {d} m deep. The truck speeds up on a level road at {a} m/s². The acceleration builds up slowly, so the water does not slosh.',

  figure: figSpillTank,
  model: spillTank,
  live: null,

  items: [
    {
      ask: 'Determine the largest acceleration at which no water is lost.',
      pick: 'a0', unit: 'm/s²', sig: 3,
      distractors: [
        { name: 'leftOutTwo', value: (v, r) => r.a0 / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.a0 },
        { name: 'usedWholeHeight', value: (v, r) => (9.81 * v.H) / v.L },
        { name: 'usedDepth', value: (v, r) => (9.81 * v.d) / v.L },
        { name: 'leftOutGravity', value: (v, r) => (2 * (v.H - v.d)) / v.L },
        { name: 'usedWidth', value: (v, r) => (19.62 * (v.H - v.d)) / v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a0) >= 0.03 * r.a0,
    },
    {
      ask: 'Determine the depth of the water at the front wall while the truck speeds up at {a} m/s².',
      pick: 'f', unit: 'm', sig: 3,
      distractors: [
        { name: 'noSpill', value: (v, r) => Math.abs(v.d - (v.L * r.s) / 2) },
        { name: 'gaveMean', value: (v, r) => r.d2 },
        { name: 'usedHalfLength', value: (v, r) => v.H - (v.L * r.s) / 2 },
        { name: 'wholeDropFromRest', value: (v, r) => Math.abs(v.d - v.L * r.s) },
        { name: 'usedWidth', value: (v, r) => Math.abs(v.H - v.b * r.s) },
        { name: 'halved', value: (v, r) => r.f / 2 },
      ],
      valid: (x, v, r) => x > 0.02 && Math.abs(x - r.f) >= 0.04 * r.f,
    },
    {
      ask: 'How much water is lost?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'doubled', value: (v, r) => 2 * r.V },
        { name: 'usedFrontDepth', value: (v, r) => v.b * v.L * (v.d - r.f) },
        { name: 'wholeWedge', value: (v, r) => (v.b * v.L * v.L * r.s) / 2 },
        { name: 'gaveLeft', value: (v, r) => v.b * v.L * r.d2 },
        { name: 'emptyPart', value: (v, r) => v.b * v.L * (v.H - v.d) },
        { name: 'halved', value: (v, r) => r.V / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `With no loss the surface turns about its middle, so the rear rises by (L/2)(a/g). It reaches the top when a = 2g(${v.H} − ${v.d})/${v.L} = ${say(r.a0)} m/s².`,
    `The truck’s acceleration is larger than that, so water runs over the rear wall until the surface just touches its top. The slope is ${v.a}/9.81 = ${g(r.s)}. Front depth: ${v.H} − ${v.L}(${g(r.s)}) = ${say(r.f)} m.`,
    `The mean depth is now (${v.H} + ${g(r.f)})/2 = ${g(r.d2)} m, against ${v.d} m before. Lost: ${v.b}(${v.L})(${v.d} − ${g(r.d2)}) = ${say(r.V)} m³. The lost water does not come back, so the water is only ${g(r.d2)} m deep once the truck runs at a steady speed.`,
  ],

  refs: ['Hydraulics: relative equilibrium, linear acceleration'],

  // Hand-solved: 1.96; 0.583; 0.714.
  reference_instance: { vars: { L: 3, b: 1.6, H: 1.5, d: 1.2, a: 3 }, answers: ['1.96', '0.583', '0.762'] },

  status: 'verified',
  bank_version: null,
};
