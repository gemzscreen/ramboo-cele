// HGE-BUOY-CRANEBARGE-001 — crane barge with a hanging load: draft, metacentric height, heel when the crane swings out.
// Situation. Original scenario and wording (ROADMAP §3).
import { craneBarge } from '../../../js/models/craneBarge.js';
import { figCraneBarge } from '../../../js/figures/pilesAndBerms.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-CRANEBARGE-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.stability-floating',
  archetype: 'Crane barge with a hanging load: draft, metacentric height, heel when the crane swings out',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 20, max: 40, step: 1, unit: 'm' },
    B: { min: 10, max: 18, step: 0.5, unit: 'm' },
    W: { min: 4000, max: 12000, step: 200, unit: 'kN' },
    KG: { min: 1.5, max: 3, step: 0.1, unit: 'm' },
    w: { min: 100, max: 600, step: 20, unit: 'kN' },
    z: { min: 10, max: 22, step: 1, unit: 'm' },
    x: { min: 6, max: 16, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the length is 1.8 to 3 times the width', test: (v) => v.L >= 1.8 * v.B && v.L <= 3 * v.B },
    { rule: 'the tip is outside the barge', test: (v) => v.x >= 0.55 * v.B && v.x <= 1.1 * v.B && v.z >= 1.1 * v.x },
    { rule: 'a draft of 1 to 2.6 m and a heel of 2 to 9 degrees', test: (v) => { let r; try { r = craneBarge(v); } catch { return false; } return r.T >= 1 && r.T <= 2.6 && r.q >= 2 && r.q <= 9; } },
  ],

  stem: 'A crane stands in the middle of a rectangular barge that is {L} m long and {B} m wide. The barge and the crane weigh {W} kN together, and their center of gravity lies {KG} m above the bottom of the barge. The crane lifts a load of {w} kN, and the tip of its boom is {z} m above the bottom of the barge. The barge floats upright in sea water of 10.05 kN/m³ while the load hangs above its center line. Neglect the weight of the boom and any trim along the length.',

  figure: figCraneBarge,
  model: craneBarge,
  live: null,

  items: [
    {
      ask: 'Determine the draft with the load on the hook.',
      pick: 'T', unit: 'm', sig: 3,
      distractors: [
        { name: 'noLoad', value: (v, r) => v.W / (10.05 * v.L * v.B) },
        { name: 'freshWater', value: (v, r) => (v.W + v.w) / (9.81 * v.L * v.B) },
        { name: 'loadOnly', value: (v, r) => v.w / (10.05 * v.L * v.B) },
        { name: 'perLength', value: (v, r) => (v.W + v.w) / (10.05 * v.L * v.L) },
        { name: 'perWidth', value: (v, r) => (v.W + v.w) / (10.05 * v.B * v.B) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.012 * r.T,
    },
    {
      ask: 'A hanging load acts as if it were fixed at the tip of the boom. Determine the metacentric height GM.',
      pick: 'GM', unit: 'm', sig: 3,
      distractors: [
        { name: 'loadOnDeck', value: (v, r) => r.KB + r.BM - v.KG },
        { name: 'leftOutKB', value: (v, r) => r.BM - r.G },
        { name: 'leftOutGravity', value: (v, r) => r.KB + r.BM },
        { name: 'wholeDraft', value: (v, r) => r.T + r.BM - r.G },
        { name: 'longWay', value: (v, r) => r.KB + v.L ** 2 / (12 * r.T) - r.G },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.GM) >= 0.03 * r.GM,
    },
    {
      ask: 'The crane swings the load out until the tip of the boom is {x} m from the center line, straight to the side. By how many degrees does the barge heel, if GM stays the same?',
      pick: 'q', unit: '°', sig: 3,
      distractors: [
        { name: 'usedBM', value: (v, r) => (Math.atan((v.w * v.x) / ((v.W + v.w) * r.BM)) * 180) / Math.PI },
        { name: 'loadOnDeck', value: (v, r) => (Math.atan((v.w * v.x) / ((v.W + v.w) * (r.KB + r.BM - v.KG))) * 180) / Math.PI },
        { name: 'fromEdge', value: (v, r) => (Math.atan((v.w * (v.x - v.B / 2)) / ((v.W + v.w) * r.GM)) * 180) / Math.PI },
        { name: 'leftOutKB', value: (v, r) => (Math.atan((v.w * v.x) / ((v.W + v.w) * (r.BM - r.G))) * 180) / Math.PI },
        { name: 'leftOutGravity', value: (v, r) => (Math.atan((v.w * v.x) / ((v.W + v.w) * (r.KB + r.BM))) * 180) / Math.PI },
        { name: 'usedHeight', value: (v, r) => (Math.atan((v.w * v.z) / ((v.W + v.w) * r.GM)) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `T = (${v.W} + ${v.w})/[10.05(${v.L})(${v.B})] = ${say(r.T)} m.`,
    `KB = T/2 = ${g(r.KB)} m and BM = B²/(12T) = ${v.B}²/[12(${g(r.T)})] = ${g(r.BM)} m. With the load at the tip of the boom, KG = [${v.W}(${v.KG}) + ${v.w}(${v.z})]/${v.W + v.w} = ${g(r.G)} m. GM = ${g(r.KB)} + ${g(r.BM)} − ${g(r.G)} = ${say(r.GM)} m.`,
    `The moment ${v.w}(${v.x}) = ${v.w * v.x} kN·m heels the barge, and (W + w)GM tan θ turns it back. tan θ = ${v.w * v.x}/[${v.W + v.w}(${g(r.GM)})] = ${g((v.w * v.x) / ((v.W + v.w) * r.GM))}, so θ = ${say(r.q)}°. A crane on a barge may lift less than on land because of this heel.`,
  ],

  refs: ['Hydraulics: stability of floating bodies'],

  // Hand-solved: 6300/(10.05 x 336) = 1.86567; 0.932836 + 144/22.388 = 6.43200; G = (12 000 + 4500)/6300 = 2.61905.
  reference_instance: { vars: { L: 28, B: 12, W: 6000, KG: 2, w: 300, z: 15, x: 9 }, answers: ['1.87', '4.75', '5.16'] },

  status: 'verified',
  bank_version: null,
};
