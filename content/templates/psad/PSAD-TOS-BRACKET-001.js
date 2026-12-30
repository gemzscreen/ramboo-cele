// PSAD-TOS-BRACKET-001 — two-bar bracket: force and stretch of the tie, vertical movement of the loaded joint.
// Situation. Original scenario and wording (ROADMAP §3).
import { bracketTruss } from '../../../js/models/bracketTruss.js';
import { figBracketTruss } from '../../../js/figures/designSections.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-TOS-BRACKET-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.energy-deflections',
  archetype: 'Two-bar bracket: force and stretch of the tie, vertical movement of the loaded joint',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 30, max: 90, step: 5, unit: 'kN' },
    x: { min: 2, max: 5, step: 0.5, unit: 'm' },
    h: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    A1: { min: 900, max: 2000, step: 100, unit: 'mm²' },
    A2: { min: 500, max: 1200, step: 50, unit: 'mm²' },
  },
  constraints: [
    { rule: 'tie between 25° and 60°', test: (v) => v.h / v.x >= 0.47 && v.h / v.x <= 1.7 },
    { rule: 'tie stress between 60 and 200 MPa', test: (v) => { const s = (1000 * v.P * Math.hypot(v.x, v.h)) / v.h / v.A2; return s >= 60 && s <= 200; } },
    { rule: 'the level bar is the larger', test: (v) => v.A1 > v.A2 },
    { rule: 'height and length differ', test: (v) => v.h !== v.x },
  ],

  stem: 'A steel bracket on a wall has two pin-ended bars. A level bar {x} m long, with an area of {A1} mm², runs from the wall to joint C. A tie, with an area of {A2} mm², runs from joint C up to a point on the wall {h} m above the level bar. A load of {P} kN hangs from joint C. Take E = 200 GPa, neglect the weight of the bars, and assume that the level bar does not buckle.',

  figure: figBracketTruss,
  model: bracketTruss,
  live: null,

  items: [
    {
      ask: 'Determine the force in the tie.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveForceInTheBar', value: (v, r) => r.C },
        { name: 'usedCosineForSine', value: (v, r) => (v.P * r.tie) / v.x },
        { name: 'gaveTheLoad', value: (v, r) => v.P },
        { name: 'multipliedBySine', value: (v, r) => (v.P * v.h) / r.tie },
        { name: 'addedBothForces', value: (v, r) => r.C + v.P },
      ],
    },
    {
      ask: 'By how much does the tie stretch?',
      pick: 'e2', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedLevelLength', value: (v, r) => (r.e2 * v.x) / r.tie },
        { name: 'usedAreaOfTheBar', value: (v, r) => (r.e2 * v.A2) / v.A1 },
        { name: 'gaveChangeOfTheBar', value: (v, r) => r.e1 },
        { name: 'usedLoadForForce', value: (v, r) => (v.P * r.tie * 1000) / (v.A2 * 200) },
        { name: 'usedHeight', value: (v, r) => (r.e2 * v.h) / r.tie },
        { name: 'usedBothLengths', value: (v, r) => (r.e2 * (v.x + v.h)) / r.tie },
      ],
    },
    {
      ask: 'By how much does joint C move down?',
      pick: 'drop', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutTheBar', value: (v, r) => (r.T * r.e2) / v.P },
        { name: 'addedBothChanges', value: (v, r) => r.e1 + r.e2 },
        { name: 'tookVerticalPart', value: (v, r) => (r.e2 * v.h) / r.tie },
        { name: 'subtractedTheBar', value: (v, r) => (r.T * r.e2 - r.C * r.e1) / v.P },
        { name: 'leftOutTwoOfWork', value: (v, r) => (r.T * r.e2 + r.C * r.e1) / (2 * v.P) },
        { name: 'scaledBothByTheTie', value: (v, r) => ((r.e1 + r.e2) * r.tie) / v.h },
      ],
    },
  ],

  solution: (v, r) => [
    `Length of the tie: √(${v.x}² + ${v.h}²) = ${g(r.tie)} m. Vertical forces at C: T(${v.h}/${g(r.tie)}) = ${v.P}, so T = ${f(r.T)} kN. The level bar takes C = T(${v.x}/${g(r.tie)}) = ${g(r.C)} kN in compression.`,
    `Stretch of the tie: ${g(r.T)}(10³)(${g(1000 * r.tie)})/[${v.A2}(200 000)] = ${f(r.e2)} mm. The bar shortens by ${g(r.C)}(10³)(${g(1000 * v.x)})/[${v.A1}(200 000)] = ${g(r.e1)} mm.`,
    `Unit load at C: the bar forces are ${g(r.T / v.P)} in the tie and −${g(r.C / v.P)} in the bar.`,
    `Movement: ${g(r.T / v.P)}(${g(r.e2)}) + ${g(r.C / v.P)}(${g(r.e1)}) = ${f(r.drop)} mm downward.`,
  ],

  refs: ['Unit-load method (virtual work) for trusses: Δ = Σ n(NL/AE)'],

  // Hand-solved: tie 5 m; T = 100, C = 80; e2 = 4.167, e1 = 1.333; Δ = 1.6667(4.1667) + 1.3333(1.3333) = 8.722 mm.
  reference_instance: { vars: { P: 60, x: 4, h: 3, A1: 1200, A2: 600 }, answers: ['100', '4.17', '8.72'] },

  status: 'verified',
  bank_version: null,
};
