// HGE-HYDRO-JACK-001 — hydraulic jack with a lever: oil pressure, force of the hand, rise of the load.
// Situation. Original scenario and wording (ROADMAP §3).
import { leverJack } from '../../../js/models/leverJack.js';
import { figLeverJack } from '../../../js/figures/hatchesAndFills.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-JACK-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Hydraulic jack with a lever: oil pressure, force of the hand, rise of the load',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    W: { min: 15, max: 60, step: 5, unit: 'kN' },
    D: { min: 200, max: 400, step: 20, unit: 'mm' },
    d: { min: 20, max: 40, step: 5, unit: 'mm' },
    c: { min: 40, max: 80, step: 5, unit: 'mm' },
    L: { min: 400, max: 800, step: 50, unit: 'mm' },
    n: { min: 20, max: 60, step: 5, unit: '' },
    s: { min: 25, max: 50, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'a person can press this hard', test: (v) => { let r; try { r = leverJack(v); } catch { return false; } return r.P >= 15 && r.P <= 250; } },
    { rule: 'the lever stays near level during a stroke', test: (v) => v.s <= 0.7 * v.c },
  ],

  stem: 'A jack lifts a load of {W} kN on a piston {D} mm in diameter. The oil is pumped by a piston {d} mm in diameter, which is pushed down by a lever. The piston rod is pinned to the lever {c} mm from the pivot, and the hand presses {L} mm from the pivot, on the same side. The two pistons are at the same level. Neglect friction and the weight of the parts.',

  figure: figLeverJack,
  model: leverJack,
  live: null,

  items: [
    {
      ask: 'Determine the pressure of the oil.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedRadiusAsDiameter', value: (v, r) => 4 * r.p },
        { name: 'leftOutPi', value: (v, r) => v.W / (v.D / 1000) ** 2 },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.p / 4 },
        { name: 'multipliedByPi', value: (v, r) => (Math.PI * v.W) / (4 * (v.D / 1000) ** 2) },
        { name: 'usedCircumference', value: (v, r) => v.W / (Math.PI * (v.D / 1000)) },
        { name: 'addedAtmosphere', value: (v, r) => r.p + 101.3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.05 * Math.abs(r.p),
    },
    {
      ask: 'Take the lever as level. What force must the hand press with?',
      pick: 'P', unit: 'N', sig: 3,
      distractors: [
        { name: 'leftOutLever', value: (v, r) => r.f },
        { name: 'usedDiameterRatioOnce', value: (v, r) => (1000 * v.W * v.d * v.c) / (v.D * v.L) },
        { name: 'measuredLeverFromPin', value: (v, r) => (r.f * v.c) / (v.L - v.c) },
        { name: 'addedLeverArms', value: (v, r) => (r.f * v.c) / (v.L + v.c) },
        { name: 'usedRadiusAsDiameter', value: (v, r) => r.P / 4 },
        { name: 'doubledForce', value: (v, r) => 2 * r.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.05 * Math.abs(r.P),
    },
    {
      ask: 'How far does the load rise in {n} strokes of {s} mm of the small piston?',
      pick: 'up', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedDiameterRatioOnce', value: (v, r) => (v.n * v.s * v.d) / v.D },
        { name: 'countedStrokeAtHand', value: (v, r) => (r.up * v.c) / v.L },
        { name: 'tookHalf', value: (v, r) => r.up / 2 },
        { name: 'countedDownAndUp', value: (v, r) => 2 * r.up },
        { name: 'usedLeverRatio', value: (v, r) => (r.up * v.L) / v.c },
        { name: 'usedRadiusOfSmallPiston', value: (v, r) => r.up / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.up) >= 0.05 * Math.abs(r.up),
    },
  ],

  solution: (v, r) => [
    `Oil pressure: ${v.W}/[(π/4)(${v.D / 1000})²] = ${say(r.p)} kPa.`,
    `The same pressure acts on the small piston: ${1000 * v.W}(${v.d}/${v.D})² = ${g(r.f)} N. Moments about the pivot: P(${v.L}) = ${g(r.f)}(${v.c}), so P = ${say(r.P)} N. The force is small because the hand moves much farther than the load.`,
    `The oil keeps its volume: ${v.n}(${v.s})(${v.d}/${v.D})² = ${say(r.up)} mm.`,
  ],

  refs: ['Hydrostatics: Pascal’s law'],

  // Hand-solved: 30/0.070686 = 424; 30,000/100 = 300, 300(50/600) = 25.0; 1200/100 = 12.0.
  reference_instance: { vars: { W: 30, D: 300, d: 30, c: 50, L: 600, n: 40, s: 30 }, answers: ['424', '25.0', '12.0'] },

  status: 'verified',
  bank_version: null,
};
