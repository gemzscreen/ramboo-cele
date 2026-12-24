// HGE-BUOY-LOOSEWATER-001 — barge with a half-full water tank: metacentric radius, metacentric height, loss from the moving water.
// Situation. Original scenario and wording (ROADMAP §3).
import { looseWater } from '../../../js/models/looseWater.js';
import { figLooseWater } from '../../../js/figures/jetsAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-LOOSEWATER-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.stability-floating',
  archetype: 'Barge with a half-full water tank: metacentric radius, metacentric height, loss from the moving water',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 16, max: 30, step: 1, unit: 'm' },
    B: { min: 6, max: 10, step: 0.5, unit: 'm' },
    d: { min: 1.2, max: 2.4, step: 0.1, unit: 'm' },
    kg: { min: 1.6, max: 3.4, step: 0.1, unit: 'm' },
    l: { min: 5, max: 14, step: 1, unit: 'm' },
    b: { min: 4, max: 9, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the tank fits in the barge', test: (v) => v.l <= 0.6 * v.L && v.b <= v.B - 1 },
    { rule: 'the barge stays stable, and the moving water matters', test: (v) => { let r; try { r = looseWater(v); } catch { return false; } return r.GMf >= 0.25 && r.loss >= 0.18 * r.GM && r.GM <= 2.5; } },
  ],

  stem: 'A box-shaped barge is {L} m long and {B} m wide and floats upright in fresh water with a draft of {d} m. Its center of gravity, with everything on board, is {kg} m above its flat bottom. One tank in the barge is only half full of fresh water. The water surface in the tank is {l} m long and {b} m wide, with the width across the barge. Consider small sideways tilts.',

  figure: figLooseWater,
  model: looseWater,
  live: null,

  items: [
    {
      ask: 'Determine the distance from the center of buoyancy to the metacenter of the barge.',
      pick: 'BM', unit: 'm', sig: 3,
      distractors: [
        { name: 'alongLength', value: (v, r) => (v.L * v.L) / (12 * v.d) },
        { name: 'fromBottom', value: (v, r) => r.BM + v.d / 2 },
        { name: 'halfOnly', value: (v, r) => r.BM / 2 },
        { name: 'leftOutTwelve', value: (v, r) => (v.B * v.B) / (6 * v.d) },
        { name: 'aboveSurface', value: (v, r) => r.BM - v.d / 2 },
        { name: 'eighth', value: (v, r) => (v.B * v.B) / (8 * v.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.BM) >= 0.03 * r.BM,
    },
    {
      ask: 'Determine the metacentric height as if the water in the tank could not move.',
      pick: 'GM', unit: 'm', sig: 3,
      distractors: [
        { name: 'fromSurface', value: (v, r) => Math.abs(v.d + r.BM - v.kg) },
        { name: 'leftOutBuoyancy', value: (v, r) => Math.abs(r.BM - v.kg) },
        { name: 'withLoss', value: (v, r) => r.GMf },
        { name: 'fromKeelOnly', value: (v, r) => v.d / 2 + r.BM },
        { name: 'doubled', value: (v, r) => 2 * r.GM },
        { name: 'lossAdded', value: (v, r) => r.GM + r.loss },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.GM) >= 0.03 * r.GM,
    },
    {
      ask: 'Determine the metacentric height with the water in the tank free to move.',
      pick: 'GMf', unit: 'm', sig: 3,
      distractors: [
        { name: 'lossTwice', value: (v, r) => Math.abs(r.GM - 2 * r.loss) },
        { name: 'halfLoss', value: (v, r) => r.GM - r.loss / 2 },
        { name: 'lossAdded', value: (v, r) => r.GM + r.loss },
        { name: 'notMoving', value: (v, r) => r.GM },
        { name: 'lossOnly', value: (v, r) => r.loss },
        { name: 'halfOnly', value: (v, r) => r.GMf / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.GMf) >= 0.03 * r.GMf,
    },
  ],

  solution: (v, r) => [
    `BM = I/V = (LB³/12)/(LBd) = B²/(12d) = ${v.B}²/[12(${v.d})] = ${say(r.BM)} m.`,
    `The center of buoyancy is d/2 = ${g(v.d / 2)} m above the bottom. GM = ${g(v.d / 2)} + ${g(r.BM)} − ${v.kg} = ${say(r.GM)} m.`,
    `When the barge tilts, the water in the tank runs to the lower side and pushes it farther down. For the same liquid inside and outside, the loss is i/V = [${v.l}(${v.b})³/12]/[${v.L}(${v.B})(${v.d})] = ${g(r.loss)} m, whatever the depth in the tank. GM = ${g(r.GM)} − ${g(r.loss)} = ${say(r.GMf)} m. A wall along the middle of the tank would cut this loss to a quarter.`,
  ],

  refs: ['Buoyancy and flotation: metacentric height, free surface effect'],

  // Hand-solved: 2; 1; 0.733.
  reference_instance: { vars: { L: 20, B: 8, d: 2, kg: 2.5, l: 9, b: 6 }, answers: ['2.67', '1.17', '0.660'] },

  status: 'verified',
  bank_version: null,
};
