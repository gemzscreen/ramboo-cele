// PSAD-EM-GIRDER-001 — welded girder with unequal flanges: centroid, moment of inertia, section modulus.
// Situation. Original scenario and wording (ROADMAP §3).
import { unequalGirder } from '../../../js/models/unequalGirder.js';
import { figUnequalGirder } from '../../../js/figures/chasesAndClay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-GIRDER-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.centroids-inertia',
  archetype: 'Welded girder with unequal flanges: centroid, moment of inertia, section modulus',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    b1: { min: 200, max: 320, step: 10, unit: 'mm' },
    t1: { min: 16, max: 24, step: 2, unit: 'mm' },
    b2: { min: 260, max: 450, step: 10, unit: 'mm' },
    t2: { min: 20, max: 32, step: 2, unit: 'mm' },
    h: { min: 400, max: 900, step: 50, unit: 'mm' },
    w: { min: 10, max: 14, step: 2, unit: 'mm' },
  },
  constraints: [
    { rule: 'the bottom flange is clearly larger', test: (v) => v.b2 * v.t2 >= 1.5 * v.b1 * v.t1 && v.b2 >= v.b1 && v.b2 / v.t2 <= 18 && v.b1 / v.t1 <= 18 },
  ],

  stem: 'A crane girder is welded from three plates. The top flange is {b1} mm wide and {t1} mm thick, the web is {h} mm high and {w} mm thick, and the bottom flange is {b2} mm wide and {t2} mm thick. All three plates have the same vertical center line. Neglect the welds.',

  figure: figUnequalGirder,
  model: unequalGirder,
  live: null,

  items: [
    {
      ask: 'How far is the centroid above the bottom edge of the girder?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveMiddle', value: (v, r) => r.H / 2 },
        { name: 'measuredFromTop', value: (v, r) => r.H - r.y },
        { name: 'leftOutWeb', value: (v, r) => (v.b1 * v.t1 * (r.H - v.t1 / 2) + (v.b2 * v.t2 * v.t2) / 2) / (v.b1 * v.t1 + v.b2 * v.t2) },
        { name: 'leftOutTopFlange', value: (v, r) => (v.w * v.h * (v.t2 + v.h / 2) + (v.b2 * v.t2 * v.t2) / 2) / (v.w * v.h + v.b2 * v.t2) },
        { name: 'leftOutBottomFlange', value: (v, r) => (v.b1 * v.t1 * (r.H - v.t1 / 2) + v.w * v.h * (v.t2 + v.h / 2)) / (v.b1 * v.t1 + v.w * v.h) },
        { name: 'tookMeanOfCenters', value: (v, r) => (r.H - v.t1 / 2 + v.t2 + v.h / 2 + v.t2 / 2) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.05 * Math.abs(r.y),
    },
    {
      ask: 'Determine the moment of inertia about the horizontal axis through the centroid.',
      pick: 'I', unit: 'x10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'leftOutTransferTerms', value: (v, r) => (v.b1 * v.t1 ** 3 + v.w * v.h ** 3 + v.b2 * v.t2 ** 3) / 12e6 },
        { name: 'aboutBottomEdge', value: (v, r) => r.I + (r.A * r.y * r.y) / 1e6 },
        { name: 'leftOutWeb', value: (v, r) => (v.b1 * v.t1 * (r.H - v.t1 / 2 - r.y) ** 2 + v.b2 * v.t2 * (r.y - v.t2 / 2) ** 2) / 1e6 },
        { name: 'usedSolidRectangle', value: (v, r) => (v.b2 * r.H ** 3) / 12e6 },
        { name: 'leftOutTopFlange', value: (v, r) => r.I - (v.b1 * v.t1 * (r.H - v.t1 / 2 - r.y) ** 2) / 1e6 },
        { name: 'leftOutBottomFlange', value: (v, r) => r.I - (v.b2 * v.t2 * (r.y - v.t2 / 2) ** 2) / 1e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I) >= 0.05 * Math.abs(r.I),
    },
    {
      ask: 'Determine the smaller of its two elastic section moduli about this axis.',
      pick: 'S', unit: 'x10³ mm³', sig: 3,
      distractors: [
        { name: 'usedBottomEdge', value: (v, r) => (1000 * r.I) / r.y },
        { name: 'usedHalfOfHeight', value: (v, r) => (2000 * r.I) / r.H },
        { name: 'usedWholeHeight', value: (v, r) => (1000 * r.I) / r.H },
        { name: 'usedWebHeight', value: (v, r) => (1000 * r.I) / v.h },
        { name: 'addedBoth', value: (v, r) => (1000 * r.I) / r.y + r.S },
        { name: 'usedHalfOfWeb', value: (v, r) => (2000 * r.I) / v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.05 * Math.abs(r.S),
    },
  ],

  solution: (v, r) => [
    `Areas: ${v.b1}(${v.t1}) = ${v.b1 * v.t1}, ${v.h}(${v.w}) = ${v.h * v.w} and ${v.b2}(${v.t2}) = ${v.b2 * v.t2} mm², with their centers ${r.H - v.t1 / 2}, ${v.t2 + v.h / 2} and ${v.t2 / 2} mm above the bottom edge.`,
    `Centroid: [${v.b1 * v.t1}(${r.H - v.t1 / 2}) + ${v.h * v.w}(${v.t2 + v.h / 2}) + ${v.b2 * v.t2}(${v.t2 / 2})]/${r.A} = ${say(r.y)} mm.`,
    `I = Σ(bh³/12 + Ad²), with d = ${g(r.H - v.t1 / 2 - r.y)}, ${g(v.t2 + v.h / 2 - r.y)} and ${g(r.y - v.t2 / 2)} mm: I = ${say(r.I)} × 10⁶ mm⁴.`,
    `The top edge is farther from the axis: ${r.H} − ${g(r.y)} = ${g(r.H - r.y)} mm. S = ${g(r.I)}(10⁶)/${g(r.H - r.y)} = ${say(r.S)} × 10³ mm³.`,
  ],

  refs: ['Engineering mechanics: centroid and moment of inertia of built-up sections'],

  // Hand-solved: 2,660,000/14,000 = 190; 230.53 + 56.93 + 194.6 = 482; 482,067/250 = 1930.
  reference_instance: { vars: { b1: 200, t1: 20, b2: 300, t2: 20, h: 400, w: 10 }, answers: ['190', '482', '1930'] },

  status: 'verified',
  bank_version: null,
};
