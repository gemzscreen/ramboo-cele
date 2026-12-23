// HGE-BUOY-LOG-001 — wooden cylinder floating upright: metacentric radius, metacentric height, tallest that stays upright.
// Situation. Original scenario and wording (ROADMAP §3).
import { floatingLog } from '../../../js/models/floatingLog.js';
import { figFloatingLog } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-LOG-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.stability-floating',
  archetype: 'Wooden cylinder floating upright: metacentric radius, metacentric height, tallest that stays upright',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 0.5, max: 1.2, step: 0.05, unit: 'm' },
    h: { min: 0.3, max: 0.8, step: 0.05, unit: 'm' },
    s: { min: 0.55, max: 0.85, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'it floats upright, with the metacenter at least 8 mm above the center of gravity', test: (v) => { let r; try { r = floatingLog(v); } catch { return false; } return r.GM >= 8 && 1000 * v.h <= 0.96 * r.hmax; } },
    { rule: 'it is not much flatter than the limit', test: (v) => { let r; try { r = floatingLog(v); } catch { return false; } return 1000 * v.h >= 0.55 * r.hmax; } },
  ],

  stem: 'A solid wooden cylinder {D} m in diameter and {h} m high floats in fresh water with its axis upright. The wood has a specific gravity of {s}.',

  figure: figFloatingLog,
  model: floatingLog,
  live: null,

  items: [
    {
      ask: 'Determine the distance from the center of buoyancy up to the metacenter.',
      pick: 'BM', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedWholeHeight', value: (v, r) => r.BM * v.s },
        { name: 'usedRadiusForDiameter', value: (v, r) => r.BM / 4 },
        { name: 'usedSquareSection', value: (v, r) => (1000 * v.D ** 2) / (12 * v.s * v.h) },
        { name: 'usedPolarInertia', value: (v, r) => 2 * r.BM },
      ],
    },
    {
      ask: 'Determine the metacentric height.',
      pick: 'GM', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveBM', value: (v, r) => r.BM },
        { name: 'addedDistance', value: (v, r) => r.BM + r.BG },
        { name: 'usedHalfHeight', value: (v, r) => Math.abs(r.BM - 500 * v.h) },
        { name: 'usedDraft', value: (v, r) => Math.abs(r.BM - r.draft / 2) },
        { name: 'gaveBG', value: (v, r) => r.BG },
      ],
    },
    {
      ask: 'Up to what height is a cylinder of this wood and diameter stable when it floats upright?',
      pick: 'hmax', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutDryPart', value: (v, r) => (1000 * v.D) / Math.sqrt(8 * v.s) },
        { name: 'leftOutWetPart', value: (v, r) => (1000 * v.D) / Math.sqrt(8 * (1 - v.s)) },
        { name: 'usedSquareSection', value: (v, r) => (1000 * v.D) / Math.sqrt(6 * v.s * (1 - v.s)) },
        { name: 'usedRadius', value: (v, r) => r.hmax / 2 },
        { name: 'scaledByGM', value: (v, r) => (1000 * v.h * r.BM) / r.BG },
      ],
    },
  ],

  solution: (v, r) => [
    `Draft: ${v.s}(${v.h}) = ${g(r.draft / 1000)} m.`,
    `BM = I/V = (πD⁴/64)/[(πD²/4)(draft)] = D²/(16 × draft) = ${v.D}²/[16(${g(r.draft / 1000)})] = ${g(r.BM / 1000)} m = ${say(r.BM)} mm.`,
    `The center of gravity is ${v.h}/2 above the bottom and the center of buoyancy ${g(r.draft / 1000)}/2, so BG = ${g(r.BG)} mm.`,
    `GM = BM − BG = ${g(r.BM)} − ${g(r.BG)} = ${say(r.GM)} mm. It is positive, so the cylinder comes back upright after a small tilt.`,
    `At the limit BM = BG: D²/(16sh) = h(1 − s)/2, so h = D/√[8s(1 − s)] = ${v.D}/√[8(${v.s})(${g(1 - v.s)})] = ${g(r.hmax / 1000)} m = ${say(r.hmax)} mm.`,
  ],

  refs: ['Stability of floating bodies: BM = I/V'],

  // Hand-solved: 0.64/5.6 = 114 mm; − 75 = 39.3; 0.8/√1.68 = 617.
  reference_instance: { vars: { D: 0.8, h: 0.5, s: 0.7 }, answers: ['114', '39.3', '617'] },

  status: 'verified',
  bank_version: null,
};
