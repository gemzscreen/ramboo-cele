// MSTE-SURV-STAKE-001 — slope stake of a fill on ground that falls away.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { slopeStake } from '../../../js/models/slopeStake.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-STAKE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.construction-layout',
  archetype: 'Slope stake of a fill on ground that falls away',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 8, max: 14, step: 0.5, unit: 'm' },
    h: { min: 2, max: 7, step: 0.1, unit: 'm' },
    s: { min: 1.5, max: 2, step: 0.25, unit: '' },
    g: { min: 6, max: 20, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the stake is 7 to 35 m from the center', test: (v) => { let r; try { r = slopeStake(v); } catch { return false; } return r.x >= 7 && r.x <= 35; } },
  ],

  stem: 'A road on a fill has a level bed {b} m wide. At a cross section the fill is {h} m high at the center line. The side slopes are {s} horizontal to 1 vertical. On one side the ground falls away from the center line at a steady {g}%.',

  figure: null,
  model: slopeStake,
  live: null,

  items: [
    {
      ask: 'How far from the center line, measured horizontally, must the slope stake on that side be set?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'tookLevelGround', value: (v, r) => r.flat },
        { name: 'tookRisingGround', value: (v, r) => r.flat / (1 + (v.s * v.g) / 100) },
        { name: 'leftOutHalfBed', value: (v, r) => r.x - v.b / 2 },
        { name: 'usedWholeBed', value: (v, r) => (v.b + v.s * v.h) / (1 - (v.s * v.g) / 100) },
        { name: 'correctedOnce', value: (v, r) => v.b / 2 + v.s * (v.h + (v.g * v.b) / 200) },
        { name: 'leftOutSideSlope', value: (v, r) => r.flat / (1 - v.g / 100) },
      ],
    },
  ],

  solution: (v, r) => [
    `At a distance x the ground is ${v.g / 100}x lower than at the center line, so the fill there is ${v.h} + ${v.g / 100}x.`,
    `The side slope meets the ground where x = ${v.b}/2 + ${v.s}(${v.h} + ${v.g / 100}x).`,
    `x(1 − ${g((v.s * v.g) / 100)}) = ${g(r.flat)}, so x = ${say(r.x)} m.`,
    `The fill over the stake is ${g(r.hs)} m. On level ground the stake would be at ${g(r.flat)} m.`,
  ],

  refs: ['Construction surveying: slope stakes'],

  // Hand-solved: 13/(1 − 0.24) = 13/0.76 = 17.1.
  reference_instance: { vars: { b: 10, h: 4, s: 2, g: 12 }, answers: ['17.1'] },

  status: 'verified',
  bank_version: null,
};
