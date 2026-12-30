// PSAD-TOS-TIEDARCH-001 — tied arch bridge: force in a hanger, pull in the tie, push in the arch at its end.
// Situation. Original scenario and wording (ROADMAP §3).
import { tiedArch } from '../../../js/models/tiedArch.js';
import { figTiedArch } from '../../../js/figures/liftsAndGussets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-TIEDARCH-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Tied arch bridge: force in a hanger, pull in the tie, push in the arch at its end',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 30, max: 60, step: 2, unit: 'm' },
    h: { min: 5, max: 12, step: 1, unit: 'm' },
    w: { min: 20, max: 60, step: 2, unit: 'kN/m' },
    s: { min: 3, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the hangers divide the span evenly', test: (v) => Math.abs(v.L / v.s - Math.round(v.L / v.s)) < 1e-9 },
    { rule: 'the rise is 1/7 to 1/4.5 of the span', test: (v) => v.h >= v.L / 7 && v.h <= v.L / 4.5 },
  ],

  stem: 'One side of a road bridge is a parabolic arch with a span of {L} m and a rise of {h} m. A level tie joins its two ends, and one support stands on rollers. The deck hangs from the arch on upright hangers every {s} m and loads this side with {w} kN for each meter of the whole span. Take this load as uniform on the arch, and leave out the stretch of the tie and the shortening of the arch.',

  figure: figTiedArch,
  model: tiedArch,
  live: null,

  items: [
    {
      ask: 'Determine the force in a hanger.',
      pick: 'Th', unit: 'kN', sig: 3,
      distractors: [
        { name: 'oneMeter', value: (v, r) => v.w },
        { name: 'halfSpacing', value: (v, r) => r.Th / 2 },
        { name: 'twoSpaces', value: (v, r) => 2 * r.Th },
        { name: 'wholeLoadOverHangers', value: (v, r) => (v.w * v.L) / (v.L / v.s - 1) },
        { name: 'usedRise', value: (v, r) => v.w * v.h },
        { name: 'usedSupport', value: (v, r) => r.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Th) >= 0.03 * r.Th,
    },
    {
      ask: 'Determine the pull in the tie.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedQuarter', value: (v, r) => 2 * r.H },
        { name: 'usedTwelve', value: (v, r) => (2 * r.H) / 3 },
        { name: 'gaveSupport', value: (v, r) => r.V },
        { name: 'halfOfIt', value: (v, r) => r.H / 2 },
        { name: 'usedCantilever', value: (v, r) => (v.w * v.L * v.L) / (2 * v.h) },
        { name: 'usedWholeLoad', value: (v, r) => v.w * v.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'Determine the push in the arch at its end.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveTie', value: (v, r) => r.H },
        { name: 'addedForces', value: (v, r) => r.H + r.V },
        { name: 'gaveSupport', value: (v, r) => r.V },
        { name: 'usedChordSlope', value: (v, r) => Math.hypot(r.H, r.H * ((2 * v.h) / v.L)) },
        { name: 'usedWholeLoad', value: (v, r) => Math.hypot(r.H, 2 * r.V) },
        { name: 'subtracted', value: (v, r) => Math.sqrt(Math.abs(r.H * r.H - r.V * r.V)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
  ],

  solution: (v, r) => [
    `Each hanger carries the deck halfway to its two neighbors: ${v.w}(${v.s}) = ${say(r.Th)} kN.`,
    `Cut the bridge at the crown. A uniform load makes no moment in a parabolic arch, so the tie pull times the rise balances the moment of a simple beam: H = ${v.w}(${v.L})²/[8(${v.h})] = ${say(r.H)} kN. The tie does the work of the rock at the ends of an ordinary arch.`,
    `Each support carries ${v.w}(${v.L})/2 = ${g(r.V)} kN upward. The end of the arch must hold both: √(${g(r.H)}² + ${g(r.V)}²) = ${say(r.C)} kN.`,
  ],

  refs: ['Theory of structures: tied arches'],

  // Hand-solved: 150; 750; 960.
  reference_instance: { vars: { L: 40, h: 8, w: 30, s: 5 }, answers: ['150', '750', '960'] },

  status: 'verified',
  bank_version: null,
};
