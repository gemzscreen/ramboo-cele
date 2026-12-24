// HGE-SLOPE-ROCKBLOCK-001 — block of rock on a sloping crack: safety when dry, safety with water in the crack, force of the bolts.
// Situation. Original scenario and wording (ROADMAP §3).
import { rockBlock } from '../../../js/models/rockBlock.js';
import { figRockBlock } from '../../../js/figures/pumpsAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SLOPE-ROCKBLOCK-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.finite-slopes',
  archetype: 'Block of rock on a sloping crack: safety when dry, safety with water in the crack, force of the bolts',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 1000, max: 4000, step: 100, unit: 'kN' },
    q: { min: 28, max: 42, step: 1, unit: '°' },
    A: { min: 20, max: 60, step: 5, unit: 'm²' },
    c: { min: 5, max: 20, step: 1, unit: 'kPa' },
    f: { min: 30, max: 40, step: 1, unit: '°' },
    u: { min: 5, max: 15, step: 1, unit: 'kPa' },
    F0: { min: 1.5, max: 1.5, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'dry it stands, and with water it is not safe enough', test: (v) => { let r; try { r = rockBlock(v); } catch { return false; } return r.F1 >= 1.2 && r.F1 <= 2 && r.F2 >= 0.85 && r.F2 <= 1.4 && r.F1 - r.F2 >= 0.08; } },
  ],

  stem: 'Above a road a block of rock weighing {W} kN rests on a flat crack that slopes at {q}° toward the road. The contact area is {A} m². Along the crack the strength is c′ = {c} kPa and φ′ = {f}°. In a storm water fills the crack, and its pressure on the block is {u} kPa on the average over the whole contact, square to the crack. The weight of the block stays the same.',

  figure: figRockBlock,
  model: rockBlock,
  live: null,

  items: [
    {
      ask: 'Determine the factor of safety against sliding when the crack is dry.',
      pick: 'F1', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutCohesion', value: (v, r) => (r.N * r.t) / r.S },
        { name: 'leftOutFriction', value: (v, r) => (v.c * v.A) / r.S },
        { name: 'usedWholeWeight', value: (v, r) => (v.c * v.A + v.W * r.t) / r.S },
        { name: 'swappedForces', value: (v, r) => (v.c * v.A + r.S * r.t) / r.N },
        { name: 'withWater', value: (v, r) => r.F2 },
        { name: 'usedWholeWeightBoth', value: (v, r) => (v.c * v.A + v.W * r.t) / v.W },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F1) >= 0.03 * r.F1,
    },
    {
      ask: 'Determine the factor of safety when water fills the crack.',
      pick: 'F2', unit: '', sig: 3,
      distractors: [
        { name: 'dry', value: (v, r) => r.F1 },
        { name: 'waterOnCohesion', value: (v, r) => r.F1 - r.U / r.S },
        { name: 'leftOutCohesion', value: (v, r) => ((r.N - r.U) * r.t) / r.S },
        { name: 'waterPushesDown', value: (v, r) => (v.c * v.A + r.N * r.t) / (r.S + r.U) },
        { name: 'addedWater', value: (v, r) => (v.c * v.A + (r.N + r.U) * r.t) / r.S },
        { name: 'halfWater', value: (v, r) => (r.F1 + r.F2) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F2) >= 0.03 * r.F2,
    },
    {
      ask: 'Bolts anchored in the sound rock pull the block square to the crack. What total force must they give for a factor of safety of {F0} with water in the crack?',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => (v.F0 - r.F2) * r.S },
        { name: 'onlyWater', value: (v, r) => r.U },
        { name: 'dryCase', value: (v, r) => ((v.F0 - r.F1) * r.S) / r.t },
        { name: 'forSafetyOne', value: (v, r) => ((1 - r.F2) * r.S) / r.t },
        { name: 'wholeForce', value: (v, r) => (v.F0 * r.S) / r.t },
        { name: 'multipliedFriction', value: (v, r) => (v.F0 - r.F2) * r.S * r.t },
        { name: 'addedWater', value: (v, r) => r.T + r.U },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `Down the crack: ${v.W} sin ${v.q}° = ${g(r.S)} kN. Square to it: ${v.W} cos ${v.q}° = ${g(r.N)} kN. FS = [${v.c}(${v.A}) + ${g(r.N)} tan ${v.f}°]/${g(r.S)} = ${say(r.F1)}.`,
    `The water carries ${v.u}(${v.A}) = ${r.U} kN of the force square to the crack: FS = [${v.c * v.A} + (${g(r.N)} − ${r.U}) tan ${v.f}°]/${g(r.S)} = ${say(r.F2)}. The weight down the crack has not changed, only the friction is smaller.${r.F2 < 1 ? ' This is below 1, so the block would slide in the storm.' : ''}`,
    `The bolts add friction T tan ${v.f}°. ${v.F0}(${g(r.S)}) = ${g(r.F2 * r.S)} + T(${g(r.t)}), so T = ${say(r.T)} kN. Drain holes would make this force smaller, but ${r.F1 < v.F0 ? `even a dry crack has only FS = ${g(r.F1)}, so some bolts are still needed` : `they can become blocked, so the bolts are the surer way`}.`,
  ],

  refs: ['Slope stability: sliding of a block on a plane'],

  // Hand-solved: 1.61; 1.33; 239.
  reference_instance: { vars: { W: 2000, q: 30, A: 40, c: 10, f: 35, u: 10, F0: 1.5 }, answers: ['1.61', '1.33', '239'] },

  status: 'verified',
  bank_version: null,
};
