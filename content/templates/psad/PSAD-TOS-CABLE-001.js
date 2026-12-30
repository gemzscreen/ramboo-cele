// PSAD-TOS-CABLE-001 — parabolic cable with a uniform horizontal load.
// Situation. Original scenario and wording (ROADMAP §3).
import { parabolicCable } from '../../../js/models/parabolicCable.js';
import { figCable } from '../../../js/figures/beamsSimple.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-TOS-CABLE-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Parabolic cable, supports at one level: horizontal tension, maximum tension, support angle',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 40, max: 120, step: 5, unit: 'm' },
    s: { min: 4, max: 15, step: 0.5, unit: 'm' },
    w: { min: 4, max: 20, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'sag between 8% and 18% of the span', test: (v) => v.s / v.L >= 0.08 && v.s / v.L <= 0.18 },
  ],

  stem: 'A suspended pipeline crossing is carried by a main cable that hangs between two towers {L} m apart, with its ends at the same level. At midspan the cable sags {s} m below the supports. Closely spaced hangers bring a load of {w} kN per metre of horizontal length to the cable. '
    + 'Neglect the weight of the cable.',

  figure: figCable,
  model: parabolicCable,
  live: null,

  items: [
    {
      ask: 'Determine the tension at the lowest point of the cable.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveVerticalReaction', value: (v, r) => r.V },
        { name: 'usedHalfSpanMomentOnly', value: (v, r) => 2 * r.H },
        { name: 'gaveMaximumTension', value: (v, r) => r.T },
        { name: 'usedFixedEndMoment', value: (v, r) => (r.H * 8) / 12 },
        { name: 'halvedTheTension', value: (v, r) => r.H / 2 },
      ],
    },
    {
      ask: 'Determine the maximum tension in the cable.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveHorizontalTension', value: (v, r) => r.H },
        { name: 'addedTheComponents', value: (v, r) => r.H + r.V },
        { name: 'usedFullLoadAtOneEnd', value: (v, r) => Math.hypot(r.H, 2 * r.V) },
        { name: 'subtractedTheSquares', value: (v, r) => Math.sqrt(r.H ** 2 - r.V ** 2) },
        { name: 'gaveVerticalReaction', value: (v, r) => r.V },
      ],
    },
    {
      ask: 'What angle does the cable make with the horizontal at the supports?',
      pick: 'angle', unit: '°', sig: 3,
      distractors: [
        { name: 'usedStraightLineToLowPoint', value: (v) => (Math.atan((2 * v.s) / v.L) * 180) / Math.PI },
        { name: 'measuredFromVertical', value: (v, r) => 90 - r.angle },
        { name: 'usedSagOverSpan', value: (v) => (Math.atan(v.s / v.L) * 180) / Math.PI },
        { name: 'usedFullLoadAtOneEnd', value: (v, r) => (Math.atan((2 * r.V) / r.H) * 180) / Math.PI },
      ],
    },
  ],

  solution: (v, r) => [
    'A cable cannot resist bending. At any point, the moment that the reaction and the loads would cause in a simple beam of the same span is balanced by the horizontal tension times the drop below the supports.',
    `At midspan: Hs = wL²/8, so H = wL²/(8s) = ${v.w}(${v.L})²/[8(${v.s})] = ${f(r.H)} kN. The cable is level there, so this is the whole tension.`,
    `Each support carries half the load: V = ${v.w}(${v.L})/2 = ${g(r.V)} kN.`,
    `The tension is largest at the supports: T = √(${g(r.H)}² + ${g(r.V)}²) = ${f(r.T)} kN.`,
    `Slope there: tan θ = V/H = ${g(r.V / r.H)}, so θ = ${f(r.angle)}°. For a parabola this is also 4s/L.`,
  ],

  refs: ['Parabolic cable: H = wL²/(8s), Tmax = √(H² + V²)'],

  // Hand-solved: H = 12(6400)/64 = 1200; V = 480; T = sqrt(1440000 + 230400) = 1292.44; tan = 0.4, 21.80 deg.
  reference_instance: { vars: { L: 80, s: 8, w: 12 }, answers: ['1200', '1290', '21.8'] },

  status: 'verified',
  bank_version: null,
};
